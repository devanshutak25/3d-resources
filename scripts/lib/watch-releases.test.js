// Run: node scripts/lib/watch-releases.test.js
const assert = require('assert/strict');
const { highestTag, WATCHLIST } = require('../watch-releases');

const tagsOf = name => WATCHLIST.find(w => w.name === name).config.tags;
assert.equal(highestTag(['v5.9.1', 'v5.10.0', 'v5.11.0-rc1', 'v2.79b'], tagsOf('Blender')), 'v5.10.0');
assert.equal(highestTag(['v42.0-beta2', 'v6.0.5', 'v6.0.5.1', 'v6.1.0-beta1'], tagsOf('Krita')), 'v6.0.5.1');
assert.equal(highestTag(['GIMP_3_3_2', 'GIMP_3_2_10', 'GIMP_3_2_8', 'GIMP_3_4_0_RC1', 'GIMP_3_2_2-windows-fixes'], tagsOf('GIMP')), 'GIMP_3_2_10');
assert.equal(highestTag(['help'], tagsOf('GIMP')), undefined);
console.log('ok highestTag picks the newest stable version tag');
