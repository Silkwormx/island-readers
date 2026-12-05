/* Prints every line the gem trails say, as JSON. Used by tools/build_gt_lines.py. */
global.window = global;
global.matchMedia = () => ({ matches: false });
require('../data_u123.js');
require('../data_u4.js');
window.IR = { h() {}, icon() {}, shuffle: (a) => a, Snd: {}, A: { sfx: {} } };
require('../js/gemtrail.js');
process.stdout.write(JSON.stringify(window.IR.gemTrail.spoken()));
