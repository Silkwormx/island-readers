/* Prints every line the gem trails say, as JSON. Used by tools/build_gt_lines.py. */
global.window = global;
global.matchMedia = () => ({ matches: false });
require('../data_u123.js');
require('../data_u4.js');
require('../data_stop1_chants.js');
require('fs').readdirSync(__dirname + '/..').filter((f) => /^data_gt_u\d+\.js$/.test(f)).sort((a, b) => parseInt(a.slice(9), 10) - parseInt(b.slice(9), 10)).forEach((f) => require('../' + f));
window.IR = { h() {}, icon() {}, shuffle: (a) => a, Snd: {}, A: { sfx: {} } };
require('../js/gemtrail.js');
process.stdout.write(JSON.stringify(process.argv.includes('--sayas') ? window.IR.gemTrail.sayAs() : window.IR.gemTrail.spoken()));
