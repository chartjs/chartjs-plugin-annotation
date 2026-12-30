'use strict';

const path = require('path');
const childProcess = require('child_process');

const {dependencies} = require('./package.json');

const projects = ['.', 'types/tests'];

const tsVersions = Object.keys(dependencies)
  .filter((pkg) => pkg.startsWith('typescript-'))
  .sort((a, b) => b.localeCompare(a));

for (const version of tsVersions) {
  console.log(`Testing on ${version} ...`);
  for (const project of projects) {
    childProcess.execSync(`node ${tscPath(version)} -p ${project} ${moduleOptions(version)}`, {stdio: 'inherit'});
  }
}

function moduleOptions(version) {
  const major = parseInt(version.replace('typescript-', ''), 10);
  return major < 5 ? '' : '--module esnext --moduleResolution bundler';
}

function tscPath(version) {
  return path.join(__dirname, 'node_modules', version, 'lib/tsc.js');
}
