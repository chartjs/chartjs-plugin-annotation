// Measures every fixture's real pixel delta in each environment that matters,
// then derives tolerances from those measurements instead of guessing margins.
//
//   npm run measure-tolerances           report only
//   npm run measure-tolerances -- --apply   also write the derived tolerances
//
// Environments: the host's Chrome and Firefox, plus Linux Chrome and Firefox in
// a container reproducing the CI image. See README.md next to this file.
import fs from 'fs';
import os from 'os';
import {execFileSync, spawnSync} from 'child_process';
import path from 'path';
import {fileURLToPath} from 'url';
import {fixtureFiles, readTolerance, writeTolerance, forceZeroTolerance} from './prepare.js';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const IMAGE = 'chartjs-annotation-ci';
const REPORT = 'tolerances.report.json';

// CI is the gate, so Linux gets a real margin. macOS renders text 3-4x further
// from the reference than Linux does; giving it the same margin is what made
// tolerances loose, so it gets only enough to keep local runs green.
const LINUX_MARGIN = 1.5;
const HOST_MARGIN = 1.05;
// A fixture that is pixel-perfect everywhere asserts exactly that.
const ZERO_STAYS_ZERO = true;

const ceil = v => Math.ceil(v * 20000) / 20000;
const run = (cmd, args, opts = {}) =>
  execFileSync(cmd, args, {encoding: 'utf-8', maxBuffer: 64 * 1024 * 1024, ...opts});

function pixelCount(fixture) {
  const buf = fs.readFileSync(`${fixture.replace(/\.js$/, '')}.png`);
  return buf.readUInt32BE(16) * buf.readUInt32BE(20); // IHDR width * height
}

// karma prints `<Browser> ... /base/test/fixtures/<name>.js FAILED` and then
// `Difference: <n>px`, so deltas are read back from its output. Fixtures missing
// from the result passed at tolerance 0. One that failed for any other reason has
// no delta to read, so it rejects the run instead of counting as pixel-perfect.
function parseDeltas(output, label) {
  const deltas = {};
  const unmeasured = new Set();
  let fixture = null;
  for (const line of output.split('\n')) {
    const diff = line.match(/Difference: (\d+)px/);
    if (diff && fixture) {
      deltas[fixture] = Math.max(deltas[fixture] || 0, Number(diff[1]));
      fixture = null;
    } else if (/ FAILED$/.test(line)) {
      if (fixture) {
        unmeasured.add(fixture);
      }
      const failed = line.match(/\/base\/(test\/fixtures\/.+?\.js) FAILED$/);
      fixture = failed && failed[1];
    }
  }
  if (fixture) {
    unmeasured.add(fixture);
  }
  if (unmeasured.size) {
    throw new Error(`${label}: failed without reporting a pixel difference: ${[...unmeasured].join(', ')}`);
  }
  return deltas;
}

// A run that dies partway (karma DISCONNECTED, a crashed browser) still yields
// deltas for the specs it reached, and a browser that never starts yields none.
// Deriving tolerances from those would silently produce values that are too
// tight, so every requested browser has to report a complete run.
function completeBrowsers(output, requested, label) {
  const last = {};
  for (const [, browser, executed, total, rest] of output.matchAll(/^(.+?): Executed (\d+) of (\d+)(.*)$/gm)) {
    last[browser] = {executed, total, rest};
  }
  for (const [browser, {executed, total, rest}] of Object.entries(last)) {
    if (/DISCONNECTED|ERROR/.test(rest) || executed === '0' || executed !== total) {
      throw new Error(`${label}: ${browser} did not complete, ${executed} of ${total} specs ran`);
    }
  }
  const browsers = Object.keys(last);
  if (browsers.length !== requested.length) {
    throw new Error(`${label}: requested ${requested.join(', ')} but got results from ` +
      `${browsers.join(', ') || 'no browser'}`);
  }
  return browsers;
}

function measure(cmd, args, requested, label, opts) {
  let output;
  try {
    output = run(cmd, args, opts);
  } catch (err) {
    // karma exits non-zero because specs fail at tolerance 0; that is the point
    // of the run, so the deltas still have to be read out of its output.
    if (err.stdout === undefined) {
      throw err;
    }
    output = String(err.stdout);
  }
  output = output.replace(/\x1b\[[0-9;]*[A-Za-z]/g, '');
  const browsers = completeBrowsers(output, requested, label);
  console.log(`  measured ${browsers.join(', ')}`);
  return {browsers, deltas: parseDeltas(output, label)};
}

// Runs on a temporary copy, so an interrupted run cannot leave the checkout's
// fixtures at tolerance 0.
function measureHost(browsers) {
  console.log(`measuring host (${browsers.join(', ')})...`);
  const copy = fs.mkdtempSync(path.join(os.tmpdir(), 'measure-tolerances-'));
  try {
    ['karma.conf.cjs', 'package.json', 'rollup.config.js', 'src', 'test'].forEach(name =>
      fs.cpSync(name, path.join(copy, name), {recursive: true}));
    fs.symlinkSync(path.resolve('node_modules'), path.join(copy, 'node_modules'), 'junction');
    forceZeroTolerance(copy);
    return measure('npx', ['karma', 'start', './karma.conf.cjs',
      '--single-run', '--no-auto-watch', '--browsers', browsers.join(',')], browsers, 'host',
    {cwd: copy, stdio: 'pipe'});
  } finally {
    fs.rmSync(copy, {recursive: true, force: true});
  }
}

function measureLinux(browser) {
  console.log(`measuring linux ${browser} in docker (emulated; chrome takes a while)...`);
  return measure('docker', ['run', '--rm', '--platform', 'linux/amd64',
    // without this chrome hangs outright rather than running slowly
    '--shm-size=2g',
    '-v', `${process.cwd()}:/src:ro`,
    IMAGE, 'bash', '/src/scripts/measure-tolerances/in-container.sh', browser], [browser], `linux ${browser}`);
}

function derive(measurements) {
  return fixtureFiles().map(file => {
    const area = pixelCount(file);
    const ratio = env => (measurements[env].deltas[file] || 0) / area;
    const linux = Math.max(ratio('linuxChrome'), ratio('linuxFirefox'));
    const host = ratio('host');
    const current = readTolerance(file);
    const proposed = (ZERO_STAYS_ZERO && linux === 0 && host === 0)
      ? 0
      : Math.max(ceil(linux * LINUX_MARGIN), ceil(host * HOST_MARGIN));
    return {file, linux, host, current, proposed};
  });
}

const args = process.argv.slice(2);
const browsers = (args.find(a => a.startsWith('--host-browsers=')) || '').split('=')[1] || 'chrome,firefox';

// CI always runs current browsers. A cached image would keep the ones that were
// current when it was first built, so it is rebuilt for every run.
run('docker', ['build', '--pull', '--no-cache', '--platform', 'linux/amd64', '-t', IMAGE, HERE], {stdio: 'inherit'});
let measurements;
try {
  measurements = {
    host: measureHost(browsers.split(',')),
    linuxChrome: measureLinux('chrome'),
    linuxFirefox: measureLinux('firefox')
  };
} finally {
  // spawnSync, because a failure to clean up must not discard the measurements
  spawnSync('docker', ['rmi', IMAGE]);
}

const rows = derive(measurements);
const measured = Object.fromEntries(Object.entries(measurements).map(([env, m]) => [env, m.browsers]));
fs.writeFileSync(REPORT, JSON.stringify({browsers: measured, fixtures: rows}, null, 2));

const changes = rows.filter(r => r.proposed !== r.current);
const pct = v => (v * 100).toFixed(3) + '%';
console.log('\nmeasured browsers:');
Object.entries(measured).forEach(([env, names]) => console.log(`  ${env}: ${names.join(', ')}`));
console.log(`\n${changes.length} of ${rows.length} fixtures would change:\n`);
for (const r of changes.sort((a, b) => b.proposed - a.proposed)) {
  const dir = r.proposed < r.current ? 'tighter' : 'looser ';
  console.log(`  ${dir} ${r.file.replace('test/fixtures/', '').padEnd(38)} ` +
    `${pct(r.current).padStart(8)} -> ${pct(r.proposed).padStart(8)}  ` +
    `(linux ${pct(r.linux)}, host ${pct(r.host)})`);
}
const budget = rows.reduce((sum, r) => ({
  before: sum.before + r.current * pixelCount(r.file),
  after: sum.after + r.proposed * pixelCount(r.file)
}), {before: 0, after: 0});
console.log(`\ntotal allowed differing pixels: ${Math.round(budget.before).toLocaleString('en')} -> ` +
  `${Math.round(budget.after).toLocaleString('en')}`);
console.log(`report written to ${REPORT}`);

if (args.includes('--apply')) {
  changes.forEach(r => writeTolerance(r.file, r.proposed));
  console.log(`\napplied to ${changes.length} fixtures; run the suite to confirm`);
} else if (changes.length) {
  console.log('\nre-run with --apply to write these values');
}
