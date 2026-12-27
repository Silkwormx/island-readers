/* Spelling and encoding games that replace the earlier listening and picture-only trail games.
   Wrong taps never place a tile, so a misspelled word is never shown. */
(function () {
  'use strict';
  const IR = window.IR;
  if (!IR || !IR.gemTrail || !IR.gemTrail.kit) return;
  const K = IR.gemTrail.kit;
  const { h, shuffle, Snd } = IR;
  const DATA = {"F":{"u51":{"choices":["a_e","i_e","o_e","u_e"],"words":["c[a]p[e]","k[i]t[e]","r[o]p[e]","m[u]l[e]","g[a]t[e]","b[o]n[e]"],"custom":{}},"u61":{"choices":["s","es"],"words":["hat[s]","box[es]","dish[es]","cup[s]","wish[es]","bug[s]"],"custom":{}},"u71":{"choices":["set","dog","box","top"],"words":["sun[set]","hot[dog]","sand[box]","lap[top]","hill[top]"],"custom":{"sun[set]":["set","dog","web"],"hot[dog]":["dog","web","tub"],"sand[box]":["box","web","tub"],"lap[top]":["top","web","tub"],"hill[top]":["top","web","tub"]}},"u72":{"choices":["kin","bit","ten","fin","ket"],"words":["nap[kin]","rab[bit]","kit[ten]","muf[fin]","bas[ket]"],"custom":{}},"u81":{"choices":["tch","sh","ch"],"words":["ma[tch]","fe[tch]","di[tch]","hu[tch]","pa[tch]","swi[tch]"],"custom":{"ma[tch]":["tch","sh","ck"],"fe[tch]":["tch","sh","ch"],"di[tch]":["tch","sh","ch"],"hu[tch]":["tch","sh","ch"],"pa[tch]":["tch","sh","ch"],"swi[tch]":["tch","sh","ch"]}},"u82":{"choices":["dge","tch","ge"],"words":["ba[dge]","le[dge]","ju[dge]","ri[dge]","fu[dge]","lo[dge]"],"custom":{}},"u83":{"choices":["ild","old","ind","olt","ost"],"words":["w[ild]","c[old]","f[ind]","c[olt]","p[ost]","ch[ild]"],"custom":{"w[ild]":["ild","old","ind"],"c[old]":["old","olt","ost"],"f[ind]":["ind","ild","old"],"c[olt]":["olt","old","ost"],"p[ost]":["ost","old","olt"],"ch[ild]":["ild","ind","old"]}},"u91":{"choices":["ar","or","er"],"words":["c[ar]","p[ar]k","f[ar]m","b[ar]n","st[ar]","d[ar]k"],"custom":{}},"u92":{"choices":["or","ore","ar"],"words":["c[or]n","m[ore]","f[or]k","st[ore]","h[or]n","sh[ore]"],"custom":{"c[or]n":["or","ore","ar"],"m[ore]":["ore","or","ar"],"f[or]k":["or","ore","ar"],"st[ore]":["ore","or","ar"],"h[or]n":["or","ore","ar"],"sh[ore]":["ore","or","ar"]}},"u93":{"choices":["er","ar","or"],"words":["f[er]n","h[er]d","t[er]m","p[er]ch","lett[er]","numb[er]"],"custom":{}},"u94":{"choices":["ir","ur","er"],"words":["b[ir]d","g[ir]l","t[ur]n","h[ur]t","f[er]n","sh[ir]t"],"custom":{}},"u101":{"choices":["air","are","ar"],"words":["ch[air]","sh[are]","st[air]","c[are]","h[air]","sp[are]"],"custom":{}},"u102":{"choices":["ear","air","ar"],"words":["h[ear]","n[ear]","y[ear]","g[ear]","cl[ear]","sp[ear]"],"custom":{}},"u111":{"choices":["ai","ay","a"],"words":["r[ai]n","d[ay]","w[ai]t","pl[ay]","tr[ai]l","st[ay]"],"custom":{}},"u112":{"choices":["ee","ea","ey"],"words":["b[ee]","tr[ee]","b[ea]ch","l[ea]f","k[ey]","s[ee]d"],"custom":{"b[ee]":["ee","ey","e"],"tr[ee]":["ee","ey","e"],"b[ea]ch":["ea","ee","ey"],"l[ea]f":["ea","ey","e"],"k[ey]":["ey","ee","ea"],"s[ee]d":["ee","ey","e"]}},"u121":{"choices":["oa","oe","o"],"words":["b[oa]t","t[oe]","c[oa]t","r[oa]d","h[oe]","g[oa]t"],"custom":{}},"u122":{"choices":["ow","oa","o"],"words":["sn[ow]","sl[ow]","gl[ow]","sh[ow]","b[ow]l","gr[ow]"],"custom":{}},"u123":{"choices":["igh","ie","i"],"words":["n[igh]t","p[ie]","l[igh]t","t[ie]","r[igh]t","h[igh]"],"custom":{}},"u131":{"choices":["oo","u","o"],"words":["b[oo]k","p[u]t","h[oo]k","p[u]sh","f[oo]t","b[u]sh"],"custom":{}},"u133":{"choices":["ew","ui","ue"],"words":["st[ew]","fr[ui]t","gl[ue]","cr[ew]","s[ui]t","bl[ue]"],"custom":{}},"u141":{"choices":["aw","au","augh"],"words":["s[aw]","h[au]l","c[augh]t","cl[aw]","f[au]lt","t[augh]t"],"custom":{}},"u151":{"choices":["oi","oy","o"],"words":["c[oi]n","b[oy]","j[oi]n","t[oy]","s[oi]l","j[oy]"],"custom":{}},"u152":{"choices":["ou","oa","ow"],"words":["cl[ou]d","l[ou]d","h[ou]se","m[ou]se","f[ou]nd","sh[ou]t"],"custom":{}},"u153":{"choices":["ow","ou","oa"],"words":["c[ow]","d[ow]n","t[ow]n","[ow]l","h[ow]","cl[ow]n"],"custom":{}},"u161":{"choices":["eigh","ei","ay"],"words":["[eigh]t","w[eigh]","v[ei]n","sl[eigh]","v[ei]l","fr[eigh]t"],"custom":{}},"u162":{"choices":["ew","ue","oo"],"words":["n[ew]","bl[ew]","fl[ew]","f[ew]","st[ew]","dr[ew]"],"custom":{}},"u163":{"choices":["ough","oa","ow"],"words":["th[ough]","d[ough]","th[ough]t","b[ough]t","t[ough]","r[ough]"],"custom":{}},"u171":{"choices":["ce","se","ge"],"words":["i[ce]","ni[ce]","fa[ce]","ra[ce]","mi[ce]","pla[ce]"],"custom":{"i[ce]":["ce","ge","te"],"ni[ce]":["ce","ge","te"],"fa[ce]":["ce","ge","te"],"ra[ce]":["ce","ge","te"],"mi[ce]":["ce","ge","te"],"pla[ce]":["ce","ge","te"]}},"u172":{"choices":["ge","j","g"],"words":["[ge]m","ca[ge]","pa[ge]","hu[ge]","sta[ge]","a[ge]"],"custom":{"[ge]m":["ge","j","ga"],"ca[ge]":["ge","j","g"],"pa[ge]":["ge","j","g"],"hu[ge]":["ge","j","g"],"sta[ge]":["ge","j","g"],"a[ge]":["ge","j","g"]}},"u181":{"choices":["kn","wr","n"],"words":["[kn]ock","[wr]ap","[kn]ee","[wr]ite","[kn]ife","[wr]ong"],"custom":{"[kn]ock":["kn","wr","m"],"[wr]ap":["wr","kn","m"],"[kn]ee":["kn","wr","m"],"[wr]ite":["wr","kn","m"],"[kn]ife":["kn","wr","m"],"[wr]ong":["wr","kn","m"]}},"u182":{"choices":["mb","gn","gh"],"words":["la[mb]","co[mb]","si[gn]","[gn]at","[gh]ost","thu[mb]"],"custom":{"la[mb]":["mb","gn","gh"],"co[mb]":["mb","gn","gh"],"si[gn]":["gn","mb","gh"],"[gn]at":["gn","mb","gh"],"[gh]ost":["gh","gn","mb"],"thu[mb]":["mb","gn","gh"]}},"u211":{"choices":["un","dis","re"],"words":["[un]lock","[dis]like","[un]zip","[un]pack","[dis]agree","[un]tie"],"custom":{}},"u212":{"choices":["re","pre","un"],"words":["[re]build","[pre]heat","[re]fill","[pre]view","[re]paint","[pre]school"],"custom":{}}},"S":{"u01":{"bins":[["m","m"],["s","s"],["a","a"]],"items":[["mat","m"],["mats","m"],["sat","s"],["am","a"],["at","a"]],"rule":"Read the first letter. Tap that letter."},"u02":{"bins":[["p","p"],["f","f"],["n","n"]],"items":[["pin","p"],["pan","p"],["fin","f"],["fan","f"],["nap","n"]],"rule":"Read the first letter. Tap that letter."},"u03":{"bins":[["o","o"],["u","u"],["a","a"]],"items":[["pot","o"],["top","o"],["mop","o"],["cup","u"],["sun","u"],["mud","u"],["cat","a"],["cap","a"]],"rule":"Read the vowel in the middle."},"u04":{"bins":[["a","a"],["e","e"],["u","u"]],"items":[["bag","a"],["bat","a"],["bed","e"],["pen","e"],["bug","u"],["mug","u"]],"rule":"Read the vowel in the middle."},"u05":{"bins":[["h","h"],["r","r"],["l","l"],["w","w"]],"items":[["hat","h"],["hen","h"],["hut","h"],["rat","r"],["rug","r"],["log","l"],["leg","l"],["lid","l"],["wig","w"],["web","w"]],"rule":"Read the first letter. Tap that letter."},"u06":{"bins":[["j","j"],["y","y"],["x","x at the end"]],"items":[["jam","j"],["jet","j"],["jug","j"],["yam","y"],["yak","y"],["fox","x"],["box","x"],["six","x"]],"rule":"j and y start words. x can end a word."},"u07":{"bins":[["v","v"],["z","z"],["w","w"]],"items":[["van","v"],["vet","v"],["vest","v"],["zip","z"],["zap","z"],["zigzag","z"],["web","w"]],"rule":"Read the first letter. Tap that letter."},"u51":{"bins":[["short","short vowel"],["long","silent e"]],"items":[["cap","short"],["kit","short"],["cub","short"],["cake","long"],["cape","long"],["kite","long"]],"rule":"Silent e at the end makes the vowel say its name."},"u53":{"bins":[["ve","v + e"],["me","m + e"],["ne","n + e"]],"items":[["have","ve"],["give","ve"],["love","ve"],["glove","ve"],["come","me"],["some","me"],["done","ne"],["none","ne"]],"rule":"These words end in e after m, n, or v."},"u62":{"bins":[["td","t or d + ed"],["other","other + ed"]],"items":[["landed","td"],["rested","td"],["melted","td"],["handed","td"],["jumped","other"],["filled","other"],["helped","other"],["packed","other"]],"rule":"After t or d, ed adds a beat."},"u63":{"bins":[["ing","ing"],["base","base word"]],"items":[["hanging","ing"],["lifting","ing"],["helping","ing"],["jumping","ing"],["hang","base"],["jump","base"],["lift","base"],["help","base"]],"rule":"Add ing to a base word to tell what is happening."},"u71":{"bins":[["one","one word"],["two","two small words"]],"items":[["sun","one"],["bath","one"],["dog","one"],["tub","one"],["sunset","two"],["bathtub","two"],["hotdog","two"],["sandbox","two"]],"rule":"Two small words can join to make a compound word."},"u72":{"bins":[["same","same vowels"],["diff","different vowels"]],"items":[["rabbit","same"],["kitten","same"],["muffin","same"],["tennis","same"],["napkin","diff"],["basket","diff"],["helmet","diff"],["picnic","diff"]],"rule":"A consonant closes each syllable, so the vowel stays short."},"u73":{"bins":[["open","open syllable"],["closed","closed syllable"]],"items":[["go","open"],["me","open"],["robot","open"],["tulip","open"],["got","closed"],["met","closed"],["rocket","closed"],["tablet","closed"]],"rule":"An open syllable ends in a vowel. The vowel says its name."},"u81":{"bins":[["atch","atch"],["etch","etch"],["itch","itch"],["utch","utch"]],"items":[["match","atch"],["catch","atch"],["fetch","etch"],["sketch","etch"],["itch","itch"],["ditch","itch"],["hutch","utch"],["clutch","utch"]],"rule":"After one short vowel, tch spells the end sound."},"u82":{"bins":[["dge","dge"],["tch","tch"]],"items":[["badge","dge"],["edge","dge"],["ridge","dge"],["fudge","dge"],["batch","tch"],["etch","tch"],["ditch","tch"],["notch","tch"]],"rule":"English words do not end in j. Use dge after a short vowel."},"u83":{"bins":[["ild","ild"],["old","old"],["ind","ind"],["ost","ost"]],"items":[["wild","ild"],["mild","ild"],["cold","old"],["gold","old"],["find","ind"],["kind","ind"],["most","ost"],["post","ost"]],"rule":"In these families, i and o say their names."},"u91":{"bins":[["ar","ends in ar"],["ark","ends in ark"],["art","ends in art"]],"items":[["car","ar"],["jar","ar"],["park","ark"],["dark","ark"],["cart","art"],["part","art"]],"rule":"Bossy r changes the vowel before it."},"u92":{"bins":[["ar","ar"],["or","or"],["ore","ore"]],"items":[["car","ar"],["farm","ar"],["corn","or"],["fork","or"],["more","ore"],["store","ore"]],"rule":"Use or in the middle. ore can go at the end."},"u93":{"bins":[["ar","ar"],["or","or"],["er","er"]],"items":[["car","ar"],["farm","ar"],["corn","or"],["fork","or"],["her","er"],["fern","er"]],"rule":"Bossy r changes e, a, and o before it."},"u94":{"bins":[["ir","ir"],["ur","ur"],["er","er"]],"items":[["bird","ir"],["girl","ir"],["fur","ur"],["burn","ur"],["her","er"],["fern","er"]],"rule":"ir, ur, and er can all spell the same sound."},"u101":{"bins":[["air","air"],["are","are"],["ar","ar"]],"items":[["fair","air"],["hair","air"],["care","are"],["share","are"],["car","ar"],["star","ar"]],"rule":"air and are can spell the same sound."},"u102":{"bins":[["ear","ear"],["air","air"],["are","are"]],"items":[["hear","ear"],["near","ear"],["chair","air"],["fair","air"],["share","are"],["care","are"]],"rule":"In ear, air, and are, r changes the vowels before it."},"u111":{"bins":[["ai","ai"],["ay","ay"],["a","a"]],"items":[["rain","ai"],["wait","ai"],["day","ay"],["play","ay"],["mat","a"],["cat","a"]],"rule":"ai stays in the middle. ay goes at the end."},"u112":{"bins":[["ee","ee"],["ea","ea"],["ey","ey"]],"items":[["tree","ee"],["seed","ee"],["beach","ea"],["leaf","ea"],["key","ey"]],"rule":"ee and ea often stay inside words. ey can go at the end."},"u121":{"bins":[["oa","oa"],["oe","oe"],["o","o"]],"items":[["boat","oa"],["toad","oa"],["toe","oe"],["hoe","oe"],["top","o"],["cot","o"]],"rule":"oa stays in the middle. oe can go at the end."},"u122":{"bins":[["ow","ow"],["oa","oa"],["o","o"]],"items":[["snow","ow"],["bowl","ow"],["boat","oa"],["coat","oa"],["pot","o"],["hot","o"]],"rule":"ow can go at the end or before l and n."},"u123":{"bins":[["igh","igh"],["ie","ie"],["i","i"]],"items":[["night","igh"],["high","igh"],["pie","ie"],["tie","ie"],["pit","i"]],"rule":"igh often goes before t. ie can go at the end."},"u131":{"bins":[["oo","oo"],["u","u"]],"items":[["book","oo"],["cook","oo"],["foot","oo"],["put","u"],["push","u"],["pull","u"]],"rule":"oo and u can spell the same short oo sound."},"u132":{"bins":[["oo","oo"],["u","u"],["o","o"]],"items":[["moon","oo"],["spoon","oo"],["pool","oo"],["put","u"],["push","u"],["top","o"],["hot","o"]],"rule":"Two o letters together make one vowel sound in moon."},"u133":{"bins":[["ew","ew"],["ui","ui"],["ue","ue"]],"items":[["new","ew"],["chew","ew"],["fruit","ui"],["suit","ui"],["glue","ue"],["blue","ue"]],"rule":"ui stays in the middle. ew and ue go at the end."},"u141":{"bins":[["aw","aw"],["au","au"],["augh","augh"]],"items":[["saw","aw"],["claw","aw"],["haul","au"],["fault","au"],["caught","augh"],["taught","augh"]],"rule":"au stays inside a word. aw can go at the end."},"u142":{"bins":[["ead","ead"],["other","other ea words"],["e","e"]],"items":[["bread","ead"],["head","ead"],["thread","ead"],["sweat","other"],["deaf","other"],["meant","other"],["bed","e"],["red","e"]],"rule":"ea can say short e, as in bread."},"u151":{"bins":[["oi","oi"],["oy","oy"],["o","o"]],"items":[["coin","oi"],["join","oi"],["boy","oy"],["toy","oy"],["top","o"],["hot","o"]],"rule":"oi stays in the middle. oy goes at the end."},"u152":{"bins":[["ou","ou"],["oa","oa"],["ow","ow"]],"items":[["out","ou"],["cloud","ou"],["boat","oa"],["coat","oa"],["snow","ow"],["grow","ow"]],"rule":"ou goes at the start or middle of a word."},"u153":{"bins":[["end","ow at the end"],["mid","ow before n or l"]],"items":[["cow","end"],["how","end"],["now","end"],["down","mid"],["town","mid"],["owl","mid"]],"rule":"ow goes at the end or before n and l."},"u161":{"bins":[["eigh","eigh"],["ei","ei"],["ay","ay"]],"items":[["eight","eigh"],["weigh","eigh"],["vein","ei"],["veil","ei"],["day","ay"],["play","ay"]],"rule":"eigh and ei can both spell long a."},"u162":{"bins":[["ew","ew"],["ow","ow"],["ay","ay"]],"items":[["new","ew"],["blew","ew"],["now","ow"],["blow","ow"],["day","ay"],["stay","ay"]],"rule":"ew spells the same sound as in new."},"u163":{"bins":[["end","ough at the end"],["t","ough before t"]],"items":[["though","end"],["dough","end"],["tough","end"],["thought","t"],["bought","t"],["brought","t"]],"rule":"ough is a team of four letters."},"u171":{"bins":[["soft","soft c"],["hard","hard c"]],"items":[["ice","soft"],["nice","soft"],["cents","soft"],["cat","hard"],["cap","hard"],["clip","hard"]],"rule":"c is soft before e, i, or y."},"u172":{"bins":[["soft","soft g"],["hard","hard g"]],"items":[["gem","soft"],["cage","soft"],["giant","soft"],["got","hard"],["gum","hard"],["flag","hard"]],"rule":"g is often soft before e, i, or y."},"u181":{"bins":[["kn","kn"],["wr","wr"],["n","n"]],"items":[["knot","kn"],["knock","kn"],["wrap","wr"],["write","wr"],["not","n"]],"rule":"In kn and wr, the first letter is silent."},"u182":{"bins":[["mb","mb"],["gn","gn"],["gh","gh"]],"items":[["lamb","mb"],["comb","mb"],["sign","gn"],["gnat","gn"],["ghost","gh"]],"rule":"One letter in each of these teams is silent."},"u191":{"bins":[["er","er"],["est","est"]],"items":[["taller","er"],["faster","er"],["longer","er"],["tallest","est"],["fastest","est"],["longest","est"]],"rule":"Add er for two. Add est for three or more."},"u192":{"bins":[["ly","ly"],["ful","ful"]],"items":[["slowly","ly"],["quickly","ly"],["softly","ly"],["helpful","ful"],["careful","ful"],["playful","ful"]],"rule":"ly tells how. ful means full of."},"u201":{"bins":[["dbl","double it"],["add","just add"]],"items":[["hopping","dbl"],["running","dbl"],["bigger","dbl"],["jumping","add"],["helping","add"],["fastest","add"]],"rule":"Double the last letter to keep the vowel short."},"u202":{"bins":[["drop","drop the e"],["add","just add"]],"items":[["baking","drop"],["smiling","drop"],["riding","drop"],["jumping","add"],["singing","add"],["tallest","add"]],"rule":"Drop silent e before an ending that starts with a vowel."},"u203":{"bins":[["yi","y to i"],["keep","keep the y"]],"items":[["happiest","yi"],["cried","yi"],["puppies","yi"],["crying","keep"],["playing","keep"],["played","keep"]],"rule":"Change y to i after a consonant, but keep y before ing."},"u211":{"bins":[["un","un"],["dis","dis"],["base","base word"]],"items":[["unlock","un"],["unzip","un"],["dislike","dis"],["disagree","dis"],["lock","base"]],"rule":"A prefix goes at the start of a base word."},"u212":{"bins":[["re","re"],["pre","pre"],["un","un"]],"items":[["rebuild","re"],["refill","re"],["preheat","pre"],["preview","pre"],["unlock","un"],["unzip","un"]],"rule":"re means again. pre means before."},"u221":{"bins":[["tion","tion"],["other","other ending"]],"items":[["action","tion"],["motion","tion"],["station","tion"],["ocean","other"],["lemon","other"],["button","other"]],"rule":"tion spells the sound at the end of action."},"u222":{"bins":[["ture","ture"],["tion","tion"]],"items":[["picture","ture"],["nature","ture"],["capture","ture"],["action","tion"],["motion","tion"],["station","tion"]],"rule":"ture and tion are endings with more than one letter."},"u223":{"bins":[["ment","base word + ment"],["no","no base word"]],"items":[["payment","ment"],["movement","ment"],["shipment","ment"],["moment","no"],["cement","no"],["helmet","no"]],"rule":"Add ment to a base word to make a new word."}},"B":{"u01":{"words":["m|a|t","s|a|t","m|a|t|s","a|m","a|t"],"kind":"build"},"u02":{"words":["p|i|n","f|a|n","t|i|n","s|i|p","n|a|p"],"kind":"build"},"u03":{"words":["p|o|t","c|a|t","s|u|n","d|o|t","m|u|d"],"kind":"build"},"u04":{"words":["b|a|g","d|o|g","p|e|n","m|u|g","b|e|d"],"kind":"build"},"u05":{"words":["h|a|t","r|u|g","l|o|g","w|i|g","h|e|n"],"kind":"build"},"u06":{"words":["j|a|m","y|a|k","f|o|x","qu|i|l|t","s|i|x"],"kind":"build"},"u07":{"words":["v|a|n","z|i|p","v|e|s|t","z|a|p"],"kind":"build"},"u61":{"words":["cat|s","box|es","dish|es","bug|s","fox|es"],"kind":"ending"},"u62":{"words":["jump|ed","fill|ed","land|ed","help|ed","rest|ed"],"kind":"ending"},"u63":{"words":["hang|ing","bump|ing","lift|ing","help|ing","jump|ing"],"kind":"ending"},"u71":{"words":["sun|set","bath|tub","hot|dog","sand|box","lap|top"],"kind":"syllable"},"u72":{"words":["nap|kin","rab|bit","kit|ten","muf|fin","bas|ket"],"kind":"syllable"},"u73":{"words":["ro|bot","lem|on","pi|lot","cab|in","tu|lip","rock|et"],"kind":"syllable"},"u132":{"words":["m|oo|n","sp|oo|n","p|oo|l","b|oo|t","r|oo|m"],"kind":"build"},"u142":{"words":["h|ea|d","br|ea|d","thr|ea|d","sw|ea|t","d|ea|f"],"kind":"build"},"u53":{"words":["h|a|v|e","g|i|v|e","c|o|m|e","l|o|v|e"],"kind":"build"},"u11":{"words":["m|a|t","f|a|n","s|a|t","p|a|n"],"kind":"build"},"u12":{"words":["s|i|t","m|o|p","p|i|n","d|o|t"],"kind":"build"},"u13":{"words":["c|u|p","b|e|d","s|u|n","p|e|n"],"kind":"build"},"review":{"words":["m|a|t","p|i|n","s|u|n","d|o|g","h|a|t","j|a|m","z|i|p"],"kind":"build"}}};
  const LINES = {
  "build the word with letter tiles": "audio/spellswap/build.mp3",
  "build the word with a base word and an ending": "audio/spellswap/ending.mp3",
  "build the word with two syllable tiles": "audio/spellswap/syllable.mp3",
  "build the word then tap open or closed for its first part": "audio/spellswap/syllable73.mp3",
  "tap the missing letters to spell the word": "audio/spellswap/fill.mp3",
  "read the word and tap its spelling group": "audio/spellswap/sort.mp3"
};
  const LOG = 'ir_spelling_log_v1';

  const DIR = {
    build: 'Build the word with letter tiles.',
    ending: 'Build the word with a base word and an ending.',
    syllable: 'Build the word with two syllable tiles.',
    syllable73: 'Build the word, then tap open or closed for its first part.',
    fill: 'Tap the missing letters to spell the word.',
    sort: 'Read the word and tap its spelling group.'
  };
  const TITLE = {
    build: 'Tide Pool Spell-Up',
    ending: 'Base and Ending Spell-Up',
    syllable: 'Syllable Tile Builder',
    fill: 'Spelling Path',
    sort: 'Spelling Pattern Sort'
  };

  function say(text) {
    const k = String(text).toLowerCase().replace(/[^a-z\s]/g, ' ').replace(/\s+/g, ' ').trim();
    if (LINES[k]) return Snd.play(LINES[k]);
    return K.sayText(text);
  }
  function teacher() { return !!(IR.teacherMode && IR.teacherMode.isOn && IR.teacherMode.isOn()); }
  function kid() {
    const list = IR.kidList ? IR.kidList() : [];
    return (list.filter((x) => x.active)[0] || { id: 'default' }).id;
  }
  function record(L, mode, entry) {
    if (teacher()) return;
    try {
      const book = JSON.parse(localStorage.getItem(LOG) || 'null') || { v: 1, kids: {} };
      const id = kid();
      book.kids = book.kids || {};
      const list = book.kids[id] || (book.kids[id] = []);
      list.push(Object.assign({ t: new Date().toISOString(), lesson: L.key, unit: L.unit, game: mode }, entry));
      if (list.length > 1000) list.splice(0, list.length - 1000);
      localStorage.setItem(LOG, JSON.stringify(book));
    } catch (e) { /* Storage may be unavailable. Keep playing. */ }
  }

  function uniq(a) {
    const seen = {};
    return a.filter((x) => {
      const k = String(x).toLowerCase();
      if (seen[k]) return false;
      seen[k] = 1;
      return true;
    });
  }
  function options(want, pool, n) {
    const alts = shuffle(uniq(pool).filter((x) => String(x).toLowerCase() !== String(want).toLowerCase())).slice(0, n || 2);
    return shuffle([want].concat(alts)).map((x) => ({ id: x, label: x }));
  }

  function buildItems(L) {
    const d = DATA.B[L.key];
    if (!d) return [];
    const all = d.words.map((w) => w.split('|'));
    return all.map((parts) => {
      const word = parts.join('');
      const steps = parts.map((want, i) => {
        let pool = [];
        if (d.kind === 'ending') {
          if (i === 0) pool = all.map((p) => p[0]);
          else pool = L.key === 'u61' ? ['s', 'es'] : L.key === 'u62' ? ['ed', 's', 'es'] : ['ing', 'ed', 's'];
        } else if (d.kind === 'syllable') {
          pool = all.map((p) => p[i]);
        } else {
          pool = all.map((p) => p[i]).concat([].concat.apply([], all)).filter(Boolean);
          /* Prefer letters used in the same position, and keep vowels against vowels when possible. */
          const isV = (x) => /^[aeiou]$/.test(x);
          const same = uniq(pool).filter((x) => x !== want && isV(x) === isV(want) && (x.length > 1) === (want.length > 1));
          if (same.length >= 2) pool = same;
          else if (same.length === 1) pool = same.concat(shuffle(uniq(pool).filter((x) => x !== want && x !== same[0])).slice(0, 1));
        }
        return { want: want, choices: options(want, pool, 2) };
      });
      if (L.key === 'u73') {
        const first = parts[0];
        const open = /[aeiou]$/.test(first);
        steps.push({
          want: open ? 'open' : 'closed', classify: true,
          choices: [{ id: 'open', label: 'open' }, { id: 'closed', label: 'closed' }]
        });
      }
      return { word: word, parts: parts.map((p) => ({ text: p, step: 0 })), steps: steps, build: true };
    }).map((it) => {
      it.parts.forEach((p, i) => { p.step = i; });
      return it;
    });
  }

  function fillItems(L) {
    const d = DATA.F[L.key];
    if (!d) return [];
    return d.words.map((pattern) => {
      const parts = [];
      const re = /\[([^\]]+)\]|([^\[\]]+)/g;
      let m;
      const missing = [];
      while ((m = re.exec(pattern))) {
        if (m[1] != null) { missing.push(m[1]); parts.push({ text: m[1], step: 0 }); }
        else parts.push({ text: m[2], step: -1 });
      }
      const want = missing.join('_');
      const choices = (d.custom[pattern] || d.choices).slice();
      if (choices.indexOf(want) < 0) choices.push(want);
      return {
        word: pattern.replace(/[\[\]]/g, ''),
        parts: parts,
        steps: [{ want: want, choices: shuffle(choices).map((x) => ({ id: x, label: x })) }]
      };
    });
  }

  function sortData(L) {
    if (DATA.S[L.key]) return DATA.S[L.key];
    /* Earlier lessons: reuse their existing printed spelling sort. */
    if (!L.bins || !L.sort || !L.sort.length) return null;
    const bins = L.bins.slice(0, 4).map((b) => [String(b.id), String(b.label).replace(/^-/, '')]);
    const items = L.sort.filter((x) => bins.some((b) => b[0] === String(x.bin))).map((x) => [String(x.word), String(x.bin)]);
    return items.length ? { bins: bins, items: items, rule: '' } : null;
  }
  function sortItems(L) {
    const d = sortData(L);
    if (!d) return [];
    /* Take one word from each group first, so every group is practiced. */
    const groups = d.bins.map((b) => shuffle(d.items.filter((x) => x[1] === b[0])));
    const picked = [];
    let guard = 0;
    while (picked.length < Math.min(6, d.items.length) && guard++ < 50) {
      groups.forEach((g) => {
        if (g.length && picked.length < 6) picked.push(g.shift());
      });
    }
    return shuffle(picked).map((x) => ({
      word: x[0],
      parts: [{ text: x[0], step: -1 }],
      steps: [{ want: x[1], choices: d.bins.map((b) => ({ id: b[0], label: b[1] })) }]
    }));
  }

  function modeFor(L, g, forced) {
    if (forced) return forced;
    if (!g) return null;
    if (g.type === 'beats') return DATA.B[L.key] ? DATA.B[L.key].kind : null;
    if (g.type === 'yesno') {
      if (DATA.S[L.key]) return 'sort';
      return null;
    }
    if (g.type === 'pick' && g.answer !== 'word') {
      if (DATA.F[L.key]) return 'fill';
      if (DATA.B[L.key]) return DATA.B[L.key].kind;
      return null;
    }
    return null;
  }

  function play(ctx, forced, g) {
    const L = ctx.L;
    const mode = modeFor(L, g, forced);
    if (!mode) return false;
    let items = mode === 'sort' ? sortItems(L) : mode === 'fill' ? fillItems(L) : buildItems(L);
    if (!items.length) return false;
    if (mode !== 'sort') items = shuffle(items).slice(0, 5);
    const dir = mode === 'syllable' && L.key === 'u73' ? DIR.syllable73 : DIR[mode];
    const title = TITLE[mode];
    const queue = items.slice();
    let i = 0;
    let directed = false;
    let locked = false;
    let token = 0;
    const results = [];

    const view = K.shell(ctx.app, L, {
      title: title, view: 'spellswap', count: '',
      onNext() { ctx.next(); },
      onBack() { ctx.prev(); }
    });

    function finish() {
      if (!teacher() && IR.tracker && IR.tracker.logEvent && results.length) {
        const ok = results.filter(Boolean).length;
        IR.tracker.logEvent({
          kind: 'activity', id: L.key + '_spell_' + mode, lesson: L.key, unit: L.unit,
          label: title, score: Math.round(ok / results.length * 100), correct: ok, total: results.length
        });
      }
      ctx.next();
    }

    function round() {
      if (!view.scr.ok()) return;
      if (i >= queue.length) { finish(); return; }
      const my = ++token;
      const item = queue[i];
      let step = 0;
      let missed = false;
      locked = false;
      view.setCount((i + 1) + ' of ' + queue.length);
      view.stage.innerHTML = '';

      const wordEl = h('div', { class: 'ss-word' + (mode === 'sort' ? ' ss-sortword' : '') });
      const slots = item.parts.map((p) => {
        const el = h('span', { class: p.step < 0 ? 'ss-fixed' : 'ss-slot' }, p.step < 0 ? p.text : '\u00a0');
        if (p.step >= 0) el.style.minWidth = Math.max(1.15, p.text.length * 0.72 + 0.45) + 'em';
        wordEl.append(el);
        return el;
      });
      const letters = item.word.length;
      wordEl.style.setProperty('--ss-len', String(letters));
      if (letters >= 8) wordEl.classList.add('ss-long');

      const row = h('div', { class: 'ss-choices' + (mode === 'sort' ? ' ss-sortchoices' : '') });
      const status = h('p', { class: 'u11t-status ss-status', 'aria-live': 'polite' }, '\u00a0');
      const prompt = h('p', { class: 'u11t-prompt ss-prompt' }, dir);
      const src = mode !== 'sort' && IR.gemTrail.picSrc ? IR.gemTrail.picSrc(item.word) : '';
      const art = h('div', { class: 'ss-art' + (src ? '' : ' ss-noart') });
      if (src) {
        const img = h('img', { src: src, alt: '', class: 'ss-pic' });
        img.addEventListener('error', () => { art.innerHTML = ''; art.classList.add('ss-noart'); });
        art.append(img);
      }
      /* In a print-first sort, reveal the picture only after the child reads and sorts the word. */
      if (mode === 'sort' && src) art.classList.add('ss-hiddenart');

      const hear = () => { Snd.stop(); return say(item.word); };
      const speaker = K.speakerBtn(hear, 'Hear the word');
      const progress = h('div', { class: 'ss-progress', 'aria-hidden': 'true' });
      queue.forEach((q, n) => progress.append(h('i', { class: n < i ? 'is-done' : n === i ? 'is-now' : '' })));

      const card = h('div', { class: 'u11t-card ss-card', 'data-game': mode, 'data-word': item.word },
        progress,
        h('div', { class: 'u11t-ask ss-ask' }, speaker, prompt),
        src ? art : null,
        wordEl, row, status);
      view.stage.append(card);

      const goOn = () => {
        if (!view.scr.ok() || my !== token) return;
        i++;
        round();
      };
      view.setNext(goOn);
      view.setBack(() => {
        if (i > 0) { i--; round(); } else ctx.prev();
      });

      function drawChoices() {
        row.innerHTML = '';
        const st = item.steps[step];
        card.setAttribute('data-step', String(step));
        if (st.classify) {
          prompt.textContent = 'Is the first part open or closed?';
        }
        st.choices.forEach((c, n) => {
          const b = h('button', {
            class: 'u11t-choice ss-choice', type: 'button',
            'data-w': c.id, 'data-n': String(n + 1),
            'aria-label': (n + 1) + '. ' + c.label
          }, h('span', { class: 'ss-label' }, c.label), IR.numBadge(n + 1));
          b.addEventListener('click', () => {
            if (locked || !view.scr.ok() || my !== token || b.disabled) return;
            if (c.id !== st.want) {
              if (!missed) {
                missed = true;
                if (!item.again) queue.push(Object.assign({}, item, { again: 1 }));
              }
              b.disabled = true;
              b.classList.add('ss-wrong');
              Array.from(row.children).forEach((x) => {
                if (x.getAttribute('data-w') === st.want) x.classList.add('u11t-hint');
              });
              status.textContent = 'Try the glowing tile.';
              Snd.stop();
              if (mode !== 'sort') say(item.word);
              else if (K.SFX && K.SFX.tryagain) Snd.play(K.SFX.tryagain);
              return;
            }
            Snd.stop();
            status.textContent = '\u00a0';
            item.parts.forEach((p, n2) => {
              if (!st.classify && p.step === step) {
                slots[n2].textContent = p.text;
                slots[n2].classList.add('is-filled');
              }
            });
            step++;
            if (step < item.steps.length) {
              if (K.SFX && K.SFX.tap) Snd.play(K.SFX.tap);
              drawChoices();
              return;
            }
            locked = true;
            b.classList.add('right');
            card.classList.add('ss-done');
            art.classList.remove('ss-hiddenart');
            wordEl.classList.add('ss-complete');
            if (progress.children[i]) progress.children[i].className = 'is-done';
            const sd = DATA.S[L.key] || null;
            const rule = sd && sd.rule;
            status.textContent = rule || item.word;
            if (!item.again) results.push(!missed);
            record(L, mode, { word: item.word, firstTry: !missed, retry: !!item.again });
            if (ctx.stats && !item.again) {
              ctx.stats.firstN = (ctx.stats.firstN || 0) + 1;
              if (!missed) ctx.stats.firstOk = (ctx.stats.firstOk || 0) + 1;
              else {
                ctx.stats.missed = ctx.stats.missed || [];
                if (ctx.stats.missed.indexOf(item.word) < 0) ctx.stats.missed.push(item.word);
              }
            }
            if (!K.reduced()) K.sparkle(wordEl, 6);
            K.goAfterRight(view, goOn, say(item.word));
          });
          row.append(b);
        });
        row.style.setProperty('--ss-n', String(st.choices.length));
        if (IR.teacherMode && IR.teacherMode.scan) IR.teacherMode.scan();
      }
      drawChoices();

      const begin = () => {
        if (!view.scr.ok() || my !== token || locked) return false;
        const first = !directed;
        directed = true;
        if (first) {
          return Promise.resolve(say(dir)).then((ok) => {
            if (!view.scr.ok() || my !== token || locked) return false;
            if (mode === 'sort') return ok;
            /* If the child or another sound interrupted the direction, do not talk over it. */
            return say(item.word);
          });
        }
        return mode === 'sort' ? Promise.resolve(true) : say(item.word);
      };
      view.setReplay(() => {
        if (mode === 'sort') return say(dir);
        return say(item.word);
      });
      const start = () => {
        if (!view.scr.ok() || my !== token) return;
        if (IR.startPageAudio) IR.startPageAudio(begin); else begin();
      };
      if (IR.waitAfterSong) IR.waitAfterSong(start); else start();
    }
    round();
    return true;
  }

  IR.spellSwap = {
    play: play,
    modeFor: modeFor,
    data: DATA,
    log() {
      try { return JSON.parse(localStorage.getItem(LOG) || 'null'); } catch (e) { return null; }
    }
  };
})();
