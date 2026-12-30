// These two imports need docs/package.json: without it, the sideEffects of the root
// package.json apply to them and the build drops both scripts without any error.
import '../../scripts/register.js';
import '../../scripts/defaults.js';
import * as Utils from '../../scripts/utils.js';

export const imports = {Utils};
