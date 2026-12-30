'use strict';

import os from 'os';
import fs from 'fs-extra';
import path from 'path';
import childProcess from 'child_process';
import process from 'process';

import {describe, it} from 'mocha';

function exec(command, options = {}) {
  const output = childProcess.execSync(command, {
    encoding: 'utf-8',
    ...options,
  });
  return output && output.trimEnd();
}

describe('Integration Tests', () => {
  const tmpDir = path.join(os.tmpdir(), 'chartjs-plugin-annotation-tmp');
  fs.rmSync(tmpDir, {recursive: true, force: true});
  fs.mkdirSync(tmpDir);

  const distDir = path.resolve('./');
  // prepack would build again and print to the output the name is read from.
  const archiveName = exec(`npm --quiet pack --ignore-scripts ${distDir}`, {cwd: tmpDir});
  fs.renameSync(
    path.join(tmpDir, archiveName),
    path.join(tmpDir, 'plugin.tgz'),
  );

  function testOnNodeProject(projectName, folders = []) {
    const projectPath = path.join(process.cwd(), 'test', 'integration', projectName);

    const packageJSONPath = path.join(projectPath, 'package.json');
    const packageJSON = JSON.parse(fs.readFileSync(packageJSONPath, 'utf-8'));

    it(packageJSON.description, () => {
      const cwd = path.join(tmpDir, projectName);
      fs.copySync(projectPath, cwd);
      folders.forEach((folder) => fs.copySync(path.resolve(folder), path.join(cwd, folder)));

      exec('npm --quiet install', {cwd, stdio: 'inherit'});
      exec('npm --quiet test', {cwd, stdio: 'inherit'});
    }).timeout(5 * 60 * 1000);
  }
  testOnNodeProject('ts', ['types']);
  testOnNodeProject('node-module');
  testOnNodeProject('node-commonjs');
});
