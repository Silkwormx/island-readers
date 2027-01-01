/* Spelling and encoding games that replace the earlier listening and picture-only trail games.
   Wrong taps never place a tile, so a misspelled word is never shown. */
(function () {
  'use strict';
  const IR = window.IR;
  if (!IR || !IR.gemTrail || !IR.gemTrail.kit) return;
  const K = IR.gemTrail.kit;
  const { h, shuffle, Snd } = IR;
  const DATA = {"F":{"u51":{"choices":["a","i","o","u"],"words":["c[a]p[e]","k[i]t[e]","r[o]p[e]","m[u]l[e]","g[a]t[e]","b[o]n[e]"],"custom":{}},"u61":{"choices":["s","es"],"words":["hat[s]","box[es]","dish[es]","cup[s]","wish[es]","bug[s]"],"custom":{}},"u71":{"choices":["set","dog","box","top"],"words":["sun[set]","hot[dog]","sand[box]","lap[top]","hill[top]"],"custom":{"sun[set]":["set","dog","web"],"hot[dog]":["dog","web","tub"],"sand[box]":["box","web","tub"],"lap[top]":["top","web","tub"],"hill[top]":["top","web","tub"]}},"u72":{"choices":["kin","bit","ten","fin","ket"],"words":["nap[kin]","rab[bit]","kit[ten]","muf[fin]","bas[ket]"],"custom":{}},"u81":{"choices":["tch","sh","ch"],"words":["ma[tch]","fe[tch]","di[tch]","hu[tch]","pa[tch]","swi[tch]"],"custom":{"ma[tch]":["tch","sh","ck"],"fe[tch]":["tch","sh","ch"],"di[tch]":["tch","sh","ch"],"hu[tch]":["tch","sh","ch"],"pa[tch]":["tch","sh","ch"],"swi[tch]":["tch","sh","ch"]}},"u82":{"choices":["dge","tch","ge"],"words":["ba[dge]","le[dge]","ju[dge]","ri[dge]","fu[dge]","lo[dge]"],"custom":{}},"u83":{"choices":["ild","old","ind","olt","ost"],"words":["w[ild]","c[old]","f[ind]","c[olt]","p[ost]","ch[ild]"],"custom":{"w[ild]":["ild","old","ind"],"c[old]":["old","olt","ost"],"f[ind]":["ind","ild","old"],"c[olt]":["olt","old","ost"],"p[ost]":["ost","old","olt"],"ch[ild]":["ild","ind","old"]}},"u91":{"choices":["ar","or","er"],"words":["c[ar]","p[ar]k","f[ar]m","b[ar]n","st[ar]","d[ar]k"],"custom":{}},"u92":{"choices":["or","ore","ar"],"words":["c[or]n","m[ore]","f[or]k","st[ore]","h[or]n","sh[ore]"],"custom":{"c[or]n":["or","ore","ar"],"m[ore]":["ore","or","ar"],"f[or]k":["or","ore","ar"],"st[ore]":["ore","or","ar"],"h[or]n":["or","ore","ar"],"sh[ore]":["ore","or","ar"]}},"u93":{"choices":["er","ar","or"],"words":["f[er]n","h[er]d","t[er]m","p[er]ch","lett[er]","numb[er]"],"custom":{}},"u94":{"choices":["ir","ur","er"],"words":["b[ir]d","g[ir]l","t[ur]n","h[ur]t","f[er]n","sh[ir]t"],"custom":{}},"u101":{"choices":["air","are","ar"],"words":["ch[air]","sh[are]","st[air]","c[are]","h[air]","sp[are]"],"custom":{}},"u102":{"choices":["ear","air","ar"],"words":["h[ear]","n[ear]","y[ear]","g[ear]","cl[ear]","sp[ear]"],"custom":{}},"u111":{"choices":["ai","ay","a"],"words":["r[ai]n","d[ay]","w[ai]t","pl[ay]","tr[ai]l","st[ay]"],"custom":{}},"u112":{"choices":["ee","ea","ey"],"words":["b[ee]","tr[ee]","b[ea]ch","l[ea]f","k[ey]","s[ee]d"],"custom":{"b[ee]":["ee","ey","e"],"tr[ee]":["ee","ey","e"],"b[ea]ch":["ea","ee","ey"],"l[ea]f":["ea","ey","e"],"k[ey]":["ey","ee","ea"],"s[ee]d":["ee","ey","e"]}},"u121":{"choices":["oa","oe","o"],"words":["b[oa]t","t[oe]","c[oa]t","r[oa]d","h[oe]","g[oa]t"],"custom":{}},"u122":{"choices":["ow","oa","o"],"words":["sn[ow]","sl[ow]","gl[ow]","sh[ow]","b[ow]l","gr[ow]"],"custom":{}},"u123":{"choices":["igh","ie","i"],"words":["n[igh]t","p[ie]","l[igh]t","t[ie]","r[igh]t","h[igh]"],"custom":{}},"u131":{"choices":["oo","u","o"],"words":["b[oo]k","p[u]t","h[oo]k","p[u]sh","f[oo]t","b[u]sh"],"custom":{}},"u133":{"choices":["ew","ui","ue"],"words":["st[ew]","fr[ui]t","gl[ue]","cr[ew]","s[ui]t","bl[ue]"],"custom":{}},"u141":{"choices":["aw","au","augh"],"words":["s[aw]","h[au]l","c[augh]t","cl[aw]","f[au]lt","t[augh]t"],"custom":{}},"u151":{"choices":["oi","oy","o"],"words":["c[oi]n","b[oy]","j[oi]n","t[oy]","s[oi]l","j[oy]"],"custom":{}},"u152":{"choices":["ou","oa","ow"],"words":["cl[ou]d","l[ou]d","h[ou]se","m[ou]se","f[ou]nd","sh[ou]t"],"custom":{}},"u153":{"choices":["ow","ou","oa"],"words":["c[ow]","d[ow]n","t[ow]n","[ow]l","h[ow]","cl[ow]n"],"custom":{}},"u161":{"choices":["eigh","ei","ay"],"words":["[eigh]t","w[eigh]","v[ei]n","sl[eigh]","v[ei]l","fr[eigh]t"],"custom":{}},"u162":{"choices":["ew","ue","oo"],"words":["n[ew]","bl[ew]","fl[ew]","f[ew]","st[ew]","dr[ew]"],"custom":{}},"u163":{"choices":["ough","oa","ow"],"words":["th[ough]","d[ough]","th[ough]t","b[ough]t","t[ough]","r[ough]"],"custom":{}},"u171":{"choices":["ce","se","ge"],"words":["i[ce]","ni[ce]","fa[ce]","ra[ce]","mi[ce]","pla[ce]"],"custom":{"i[ce]":["ce","ge","te"],"ni[ce]":["ce","ge","te"],"fa[ce]":["ce","ge","te"],"ra[ce]":["ce","ge","te"],"mi[ce]":["ce","ge","te"],"pla[ce]":["ce","ge","te"]}},"u172":{"choices":["ge","j","g"],"words":["[ge]m","ca[ge]","pa[ge]","hu[ge]","sta[ge]","a[ge]"],"custom":{"[ge]m":["ge","j","ga"],"ca[ge]":["ge","j","g"],"pa[ge]":["ge","j","g"],"hu[ge]":["ge","j","g"],"sta[ge]":["ge","j","g"],"a[ge]":["ge","j","g"]}},"u181":{"choices":["kn","wr","n"],"words":["[kn]ock","[wr]ap","[kn]ee","[wr]ite","[kn]ife","[wr]ong"],"custom":{"[kn]ock":["kn","wr","m"],"[wr]ap":["wr","kn","m"],"[kn]ee":["kn","wr","m"],"[wr]ite":["wr","kn","m"],"[kn]ife":["kn","wr","m"],"[wr]ong":["wr","kn","m"]}},"u182":{"choices":["mb","gn","gh"],"words":["la[mb]","co[mb]","si[gn]","[gn]at","[gh]ost","thu[mb]"],"custom":{"la[mb]":["mb","gn","gh"],"co[mb]":["mb","gn","gh"],"si[gn]":["gn","mb","gh"],"[gn]at":["gn","mb","gh"],"[gh]ost":["gh","gn","mb"],"thu[mb]":["mb","gn","gh"]}},"u211":{"choices":["un","dis","re"],"words":["[un]lock","[dis]like","[un]zip","[un]pack","[dis]agree","[un]tie"],"custom":{}},"u212":{"choices":["re","pre","un"],"words":["[re]build","[pre]heat","[re]fill","[pre]view","[re]paint","[pre]school"],"custom":{}}},"S":{"u01":{"bins":[["m","m","m[a]p"],["s","s","s[u]n"],["a","a","[a]nt"]],"items":[["mat","m"],["mats","m"],["sat","s"],["am","a"],["at","a"]],"rule":"Read the first letter. Tap that letter."},"u02":{"bins":[["p","p","[p]ot"],["f","f","[f]ig"],["n","n","[n]et"]],"items":[["pin","p"],["pan","p"],["fin","f"],["fan","f"],["nap","n"]],"rule":"Read the first letter. Tap that letter."},"u03":{"bins":[["o","o","d[o]g"],["u","u","b[u]g"],["a","a","h[a]t"]],"items":[["pot","o"],["top","o"],["mop","o"],["cup","u"],["sun","u"],["mud","u"],["cat","a"],["cap","a"]],"rule":"Read the vowel in the middle."},"u04":{"bins":[["a","a","c[a]t"],["e","e","h[e]n"],["u","u","s[u]n"]],"items":[["bag","a"],["bat","a"],["bed","e"],["pen","e"],["bug","u"],["mug","u"]],"rule":"Read the vowel in the middle."},"u05":{"bins":[["h","h","[h]am"],["r","r","[r]am"],["l","l","[l]amp"],["w","w","[w]in"]],"items":[["hat","h"],["hen","h"],["hut","h"],["rat","r"],["rug","r"],["log","l"],["leg","l"],["lid","l"],["wig","w"],["web","w"]],"rule":"Read the first letter. Tap that letter."},"u06":{"bins":[["j","j","[j]og"],["y","y","[y]ell"],["x","x at the end","a[x]"]],"items":[["jam","j"],["jet","j"],["jug","j"],["yam","y"],["yak","y"],["fox","x"],["box","x"],["six","x"]],"rule":"j and y start words. x can end a word."},"u07":{"bins":[["v","v","[v]ine"],["z","z","[z]oo"],["w","w","[w]ig"]],"items":[["van","v"],["vet","v"],["vest","v"],["zip","z"],["zap","z"],["zigzag","z"],["web","w"]],"rule":"Read the first letter. Tap that letter."},"u51":{"bins":[["short","short vowel","m[a]p"],["long","silent e","r[o]p[e*]"]],"items":[["cap","short"],["kit","short"],["cub","short"],["cake","long"],["cape","long"],["kite","long"]],"rule":"Silent e at the end makes the vowel say its name."},"u53":{"bins":[["ve","v + e","hi[ve]"],["me","m + e","ti[me]"],["ne","n + e","pi[ne]"]],"items":[["have","ve"],["give","ve"],["love","ve"],["glove","ve"],["come","me"],["some","me"],["done","ne"],["none","ne"]],"rule":"These words end in e after m, n, or v."},"u62":{"bins":[["td","t or d + ed","wan[t]|[ed]"],["other","other + ed","walk|[ed]"]],"items":[["landed","td"],["rested","td"],["melted","td"],["handed","td"],["jumped","other"],["filled","other"],["helped","other"],["packed","other"]],"rule":"After t or d, ed adds a beat."},"u63":{"bins":[["ing","ing","read|[ing]"],["base","base word","[read]"]],"items":[["hanging","ing"],["lifting","ing"],["helping","ing"],["jumping","ing"],["hang","base"],["jump","base"],["lift","base"],["help","base"]],"rule":"Add ing to a base word to tell what is happening."},"u71":{"bins":[["one","one word","[cat]"],["two","two small words","cup|cake"]],"items":[["sun","one"],["bath","one"],["dog","one"],["tub","one"],["sunset","two"],["bathtub","two"],["hotdog","two"],["sandbox","two"]],"rule":"Two small words can join to make a compound word."},"u72":{"bins":[["same","same vowels","rob|in"],["diff","different vowels","lem|on"]],"items":[["rabbit","same"],["kitten","same"],["muffin","same"],["tennis","same"],["napkin","diff"],["basket","diff"],["helmet","diff"],["picnic","diff"]],"rule":"A consonant closes each syllable, so the vowel stays short."},"u73":{"bins":[["open","open syllable","h[e]"],["closed","closed syllable","c[a]t"]],"items":[["go","open"],["me","open"],["robot","open"],["tulip","open"],["got","closed"],["met","closed"],["rocket","closed"],["tablet","closed"]],"rule":"An open syllable ends in a vowel. The vowel says its name."},"u81":{"bins":[["atch","atch","h[atch]"],["etch","etch","str[etch]"],["itch","itch","p[itch]"],["utch","utch","cr[utch]"]],"items":[["match","atch"],["catch","atch"],["fetch","etch"],["sketch","etch"],["itch","itch"],["ditch","itch"],["hutch","utch"],["clutch","utch"]],"rule":"After one short vowel, tch spells the end sound."},"u82":{"bins":[["dge","dge","bri[dge]"],["tch","tch","ma[tch]"]],"items":[["badge","dge"],["edge","dge"],["ridge","dge"],["fudge","dge"],["batch","tch"],["etch","tch"],["ditch","tch"],["notch","tch"]],"rule":"English words do not end in j. Use dge after a short vowel."},"u83":{"bins":[["ild","ild","ch[ild]"],["old","old","h[old]"],["ind","ind","m[ind]"],["ost","ost","h[ost]"]],"items":[["wild","ild"],["mild","ild"],["cold","old"],["gold","old"],["find","ind"],["kind","ind"],["most","ost"],["post","ost"]],"rule":"In these families, i and o say their names."},"u91":{"bins":[["ar","ends in ar","st[ar]"],["ark","ends in ark","sh[ark]"],["art","ends in art","d[art]"]],"items":[["car","ar"],["jar","ar"],["park","ark"],["dark","ark"],["cart","art"],["part","art"]],"rule":"Bossy r changes the vowel before it."},"u92":{"bins":[["ar","ar","st[ar]"],["or","or","h[or]n"],["ore","ore","sh[ore]"]],"items":[["car","ar"],["farm","ar"],["corn","or"],["fork","or"],["more","ore"],["store","ore"]],"rule":"Use or in the middle. ore can go at the end."},"u93":{"bins":[["ar","ar","st[ar]"],["or","or","h[or]n"],["er","er","h[er]d"]],"items":[["car","ar"],["farm","ar"],["corn","or"],["fork","or"],["her","er"],["fern","er"]],"rule":"Bossy r changes e, a, and o before it."},"u94":{"bins":[["ir","ir","sh[ir]t"],["ur","ur","h[ur]t"],["er","er","h[er]d"]],"items":[["bird","ir"],["girl","ir"],["fur","ur"],["burn","ur"],["her","er"],["fern","er"]],"rule":"ir, ur, and er can all spell the same sound."},"u101":{"bins":[["air","air","ch[air]"],["are","are","m[are]"],["ar","ar","b[ar]n"]],"items":[["fair","air"],["hair","air"],["care","are"],["share","are"],["car","ar"],["star","ar"]],"rule":"air and are can spell the same sound."},"u102":{"bins":[["ear","ear","d[ear]"],["air","air","p[air]"],["are","are","d[are]"]],"items":[["hear","ear"],["near","ear"],["chair","air"],["fair","air"],["share","are"],["care","are"]],"rule":"In ear, air, and are, r changes the vowels before it."},"u111":{"bins":[["ai","ai","m[ai]l"],["ay","ay","s[ay]"],["a","a","h[a]t"]],"items":[["rain","ai"],["wait","ai"],["day","ay"],["play","ay"],["mat","a"],["cat","a"]],"rule":"ai stays in the middle. ay goes at the end."},"u112":{"bins":[["ee","ee","b[ee]"],["ea","ea","s[ea]t"],["ey","ey","th[ey]"]],"items":[["tree","ee"],["seed","ee"],["beach","ea"],["leaf","ea"],["key","ey"]],"rule":"ee and ea often stay inside words. ey can go at the end."},"u121":{"bins":[["oa","oa","g[oa]t"],["oe","oe","d[oe]"],["o","o","d[o]g"]],"items":[["boat","oa"],["toad","oa"],["toe","oe"],["hoe","oe"],["top","o"],["cot","o"]],"rule":"oa stays in the middle. oe can go at the end."},"u122":{"bins":[["ow","ow","cr[ow]"],["oa","oa","r[oa]d"],["o","o","d[o]g"]],"items":[["snow","ow"],["bowl","ow"],["boat","oa"],["coat","oa"],["pot","o"],["hot","o"]],"rule":"ow can go at the end or before l and n."},"u123":{"bins":[["igh","igh","l[igh]t"],["ie","ie","l[ie]"],["i","i","s[i]t"]],"items":[["night","igh"],["high","igh"],["pie","ie"],["tie","ie"],["pit","i"]],"rule":"igh often goes before t. ie can go at the end."},"u131":{"bins":[["oo","oo","w[oo]d"],["u","u","b[u]ll"]],"items":[["book","oo"],["cook","oo"],["foot","oo"],["put","u"],["push","u"],["pull","u"]],"rule":"oo and u can spell the same short oo sound."},"u132":{"bins":[["oo","oo","f[oo]d"],["u","u","f[u]ll"],["o","o","d[o]g"]],"items":[["moon","oo"],["spoon","oo"],["pool","oo"],["put","u"],["push","u"],["top","o"],["hot","o"]],"rule":"Two o letters together make one vowel sound in moon."},"u133":{"bins":[["ew","ew","f[ew]"],["ui","ui","j[ui]ce"],["ue","ue","tr[ue]"]],"items":[["new","ew"],["chew","ew"],["fruit","ui"],["suit","ui"],["glue","ue"],["blue","ue"]],"rule":"ui stays in the middle. ew and ue go at the end."},"u141":{"bins":[["aw","aw","p[aw]"],["au","au","p[au]se"],["augh","augh","d[augh]ter"]],"items":[["saw","aw"],["claw","aw"],["haul","au"],["fault","au"],["caught","augh"],["taught","augh"]],"rule":"au stays inside a word. aw can go at the end."},"u142":{"bins":[["ead","ead","inst[ead]"],["other","other ea words","l[ea]f"],["e","e","p[e]n"]],"items":[["bread","ead"],["head","ead"],["thread","ead"],["sweat","other"],["deaf","other"],["meant","other"],["bed","e"],["red","e"]],"rule":"ea can say short e, as in bread."},"u151":{"bins":[["oi","oi","[oi]l"],["oy","oy","j[oy]"],["o","o","d[o]g"]],"items":[["coin","oi"],["join","oi"],["boy","oy"],["toy","oy"],["top","o"],["hot","o"]],"rule":"oi stays in the middle. oy goes at the end."},"u152":{"bins":[["ou","ou","l[ou]d"],["oa","oa","r[oa]d"],["ow","ow","cr[ow]"]],"items":[["out","ou"],["cloud","ou"],["boat","oa"],["coat","oa"],["snow","ow"],["grow","ow"]],"rule":"ou goes at the start or middle of a word."},"u153":{"bins":[["end","ow at the end","sn[ow]"],["mid","ow before n or l","cl[ow]n"]],"items":[["cow","end"],["how","end"],["now","end"],["down","mid"],["town","mid"],["owl","mid"]],"rule":"ow goes at the end or before n and l."},"u161":{"bins":[["eigh","eigh","n[eigh]"],["ei","ei","r[ei]n"],["ay","ay","s[ay]"]],"items":[["eight","eigh"],["weigh","eigh"],["vein","ei"],["veil","ei"],["day","ay"],["play","ay"]],"rule":"eigh and ei can both spell long a."},"u162":{"bins":[["ew","ew","f[ew]"],["ow","ow","c[ow]"],["ay","ay","s[ay]"]],"items":[["new","ew"],["blew","ew"],["now","ow"],["blow","ow"],["day","ay"],["stay","ay"]],"rule":"ew spells the same sound as in new."},"u163":{"bins":[["end","ough at the end","al[though]"],["t","ough before t","f[ough]t"]],"items":[["though","end"],["dough","end"],["tough","end"],["thought","t"],["bought","t"],["brought","t"]],"rule":"ough is a team of four letters."},"u171":{"bins":[["soft","soft c","[c]ity"],["hard","hard c","[c]up"]],"items":[["ice","soft"],["nice","soft"],["cents","soft"],["cat","hard"],["cap","hard"],["clip","hard"]],"rule":"c is soft before e, i, or y."},"u172":{"bins":[["soft","soft g","oran[ge]"],["hard","hard g","[g]ame"]],"items":[["gem","soft"],["cage","soft"],["giant","soft"],["got","hard"],["gum","hard"],["flag","hard"]],"rule":"g is often soft before e, i, or y."},"u181":{"bins":[["kn","kn","[kn]ee"],["wr","wr","[wr]ist"],["n","n","[n]et"]],"items":[["knot","kn"],["knock","kn"],["wrap","wr"],["write","wr"],["not","n"]],"rule":"In kn and wr, the first letter is silent."},"u182":{"bins":[["mb","mb","thu[mb]"],["gn","gn","[gn]ome"],["gh","gh","spa[gh]etti"]],"items":[["lamb","mb"],["comb","mb"],["sign","gn"],["gnat","gn"],["ghost","gh"]],"rule":"One letter in each of these teams is silent."},"u191":{"bins":[["er","er","small[er]"],["est","est","small[est]"]],"items":[["taller","er"],["faster","er"],["longer","er"],["tallest","est"],["fastest","est"],["longest","est"]],"rule":"Add er for two. Add est for three or more."},"u192":{"bins":[["ly","ly","kind[ly]"],["ful","ful","joy[ful]"]],"items":[["slowly","ly"],["quickly","ly"],["softly","ly"],["helpful","ful"],["careful","ful"],["playful","ful"]],"rule":"ly tells how. ful means full of."},"u201":{"bins":[["dbl","double it","sit|[t]|{ing}"],["add","just add","look|{ing}"]],"items":[["hopping","dbl"],["running","dbl"],["bigger","dbl"],["jumping","add"],["helping","add"],["fastest","add"]],"rule":"Double the last letter to keep the vowel short."},"u202":{"bins":[["drop","drop the e","hop|{ing}"],["add","just add","look|{ing}"]],"items":[["baking","drop"],["smiling","drop"],["riding","drop"],["jumping","add"],["singing","add"],["tallest","add"]],"rule":"Drop silent e before an ending that starts with a vowel."},"u203":{"bins":[["yi","y to i","funn[i]est"],["keep","keep the y","enjoy|{ing}"]],"items":[["happiest","yi"],["cried","yi"],["puppies","yi"],["crying","keep"],["playing","keep"],["played","keep"]],"rule":"Change y to i after a consonant, but keep y before ing."},"u211":{"bins":[["un","un","[un]tie"],["dis","dis","[dis]obey"],["base","base word","[pack]"]],"items":[["unlock","un"],["unzip","un"],["dislike","dis"],["disagree","dis"],["lock","base"]],"rule":"A prefix goes at the start of a base word."},"u212":{"bins":[["re","re","[re]do"],["pre","pre","[pre]pay"],["un","un","[un]tie"]],"items":[["rebuild","re"],["refill","re"],["preheat","pre"],["preview","pre"],["unlock","un"],["unzip","un"]],"rule":"re means again. pre means before."},"u221":{"bins":[["tion","tion","na{tion}"],["other","other ending","wag{on}"]],"items":[["action","tion"],["motion","tion"],["station","tion"],["ocean","other"],["lemon","other"],["button","other"]],"rule":"tion spells the sound at the end of action."},"u222":{"bins":[["ture","ture","fu{ture}"],["tion","tion","na{tion}"]],"items":[["picture","ture"],["nature","ture"],["capture","ture"],["action","tion"],["motion","tion"],["station","tion"]],"rule":"ture and tion are endings with more than one letter."},"u223":{"bins":[["ment","base word + ment","treat|{ment}"],["no","no base word","com{ment}"]],"items":[["payment","ment"],["movement","ment"],["shipment","ment"],["moment","no"],["cement","no"],["helmet","no"]],"rule":"Add ment to a base word to make a new word."}},"T":{"u53":{"words":["have","give","love","glove","come","some","done","none"],"tricky":"final-e"},"u151":{"words":["coin","boy","join","toy","soil","joy"]}},"B":{"u01":{"words":["m|a|t","s|a|t","m|a|t|s","a|m","a|t"],"kind":"build"},"u02":{"words":["p|i|n","f|a|n","t|i|n","s|i|p","n|a|p"],"kind":"build"},"u03":{"words":["p|o|t","c|a|t","s|u|n","d|o|t","m|u|d"],"kind":"build"},"u04":{"words":["b|a|g","d|o|g","p|e|n","m|u|g","b|e|d"],"kind":"build"},"u05":{"words":["h|a|t","r|u|g","l|o|g","w|i|g","h|e|n"],"kind":"build"},"u06":{"words":["j|a|m","y|a|k","f|o|x","qu|i|l|t","s|i|x"],"kind":"build"},"u07":{"words":["v|a|n","z|i|p","v|e|s|t","z|a|p"],"kind":"build"},"u61":{"words":["cat|s","box|es","dish|es","bug|s","fox|es"],"kind":"ending"},"u62":{"words":["jump|ed","fill|ed","land|ed","help|ed","rest|ed"],"kind":"ending"},"u63":{"words":["hang|ing","bump|ing","lift|ing","help|ing","jump|ing"],"kind":"ending"},"u71":{"words":["sun|set","bath|tub","hot|dog","sand|box","lap|top"],"kind":"syllable"},"u72":{"words":["nap|kin","rab|bit","kit|ten","muf|fin","bas|ket"],"kind":"syllable"},"u73":{"words":["ro|bot","lem|on","pi|lot","cab|in","tu|lip","rock|et"],"kind":"syllable"},"u132":{"words":["m|oo|n","sp|oo|n","p|oo|l","b|oo|t","r|oo|m"],"kind":"build"},"u142":{"words":["h|ea|d","br|ea|d","thr|ea|d","sw|ea|t","d|ea|f"],"kind":"build"},"u53":{"words":["h|a|v|e","g|i|v|e","c|o|m|e","l|o|v|e"],"kind":"build"},"u11":{"words":["m|a|t","f|a|n","s|a|t","p|a|n"],"kind":"build"},"u12":{"words":["s|i|t","m|o|p","p|i|n","d|o|t"],"kind":"build"},"u13":{"words":["c|u|p","b|e|d","s|u|n","p|e|n"],"kind":"build"},"review":{"words":["m|a|t","p|i|n","s|u|n","d|o|g","h|a|t","j|a|m","z|i|p"],"kind":"build"}}};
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
    sort: 'Read the word. Tap an empty box under the right sound.',
    trace: 'Tap a letter, then tap its slot.'
  };
  const TITLE = {
    build: 'Build the word with letter tiles',
    ending: 'Base and Ending Spell-Up',
    syllable: 'Syllable Tile Builder',
    fill: 'Spelling Path',
    sort: 'Spelling Pattern Sort',
    trace: 'Trace and Build'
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
      /* Silent-e vowel choice: show the whole word and tap the vowel letter that says its name. */
      if (choices.length && choices.every((c) => /^[aeiou]_e$/.test(c)) && missing.length >= 1 && /^[aeiou]$/.test(missing[0])) {
        const vowel = missing[0];
        const letters = choices.map((c) => c.charAt(0));
        if (letters.indexOf(vowel) < 0) letters.push(vowel);
        return {
          word: pattern.replace(/[\[\]]/g, ''),
          parts: parts.map((p) => ({ text: p.text, step: -1 })),
          steps: [{ want: vowel, vowel: true, choices: shuffle(letters).map((x) => ({ id: x, label: x })) }],
          vowelPick: true
        };
      }
      return {
        word: pattern.replace(/[\[\]]/g, ''),
        parts: parts,
        steps: [{ want: want, choices: shuffle(choices).map((x) => ({ id: x, label: x })) }]
      };
    });
  }

  function keyPlain(mark) {
    return String(mark || '').replace(/\[([^\]]+)\]|\{([^}]+)\}/g, (_, a, b) => String(a || b).replace(/\*$/, '')).replace(/\|/g, '');
  }
  function keyWordEl(mark) {
    const wrap = h('span', { class: 'ss-keyword' });
    const re = /\[([^\]]+)\]|\{([^}]+)\}|([^\[\]{}|]+)|(\|)/g;
    let m;
    while ((m = re.exec(String(mark || '')))) {
      if (m[4]) { wrap.append(h('span', { class: 'ss-keysplit' }, '')); continue; }
      const raw = m[1] != null ? m[1] : (m[2] != null ? m[2] : m[3]);
      const silent = /\*$/.test(raw);
      const text = raw.replace(/\*$/, '');
      const cls = 'ss-keybit' + ((m[1] != null || m[2] != null) ? ' is-hi' : '') + (m[2] != null ? ' is-chunk' : '') + (silent ? ' is-silent' : '');
      wrap.append(h('span', { class: cls }, text));
    }
    return wrap;
  }

  function sortData(L) {
    const packed = DATA.S[L.key] || null;
    /* Trail sorts use the lesson's own sort list so boil, oil, and the other lesson words can appear. */
    if (L.bins && L.sort && L.sort.length) {
      const bins = L.bins.slice(0, 4).map((b) => {
        const id = String(b.id);
        const packedBin = packed && packed.bins.filter((x) => String(x[0]) === id)[0];
        return [id, String(b.label).replace(/^-/, ''), packedBin && packedBin[2] ? packedBin[2] : ''];
      });
      const items = L.sort.filter((x) => bins.some((b) => b[0] === String(x.bin))).map((x) => [String(x.word), String(x.bin)]);
      if (items.length) return { bins: bins, items: items, rule: (packed && packed.rule) || '' };
    }
    if (packed) return packed;
    return null;
  }
  function markPattern(word, pattern) {
    const w = String(word || '');
    const p = String(pattern || '');
    if (!w || !p) return w;
    const at = w.toLowerCase().indexOf(p.toLowerCase());
    if (at < 0) return w;
    return w.slice(0, at) + '[' + w.slice(at, at + p.length) + ']' + w.slice(at + p.length);
  }
  function keyForBin(L, bin, roundWords) {
    const id = String(bin[0] || '');
    const preferred = bin[2] || '';
    const plain = keyPlain(preferred).toLowerCase();
    const taken = {};
    (roundWords || []).forEach((w) => { taken[String(w).toLowerCase()] = 1; });
    if (plain && !taken[plain]) return preferred;
    const bank = (IR.gemTrail && IR.gemTrail.lessonWordBank) ? IR.gemTrail.lessonWordBank(L) : [];
    const alt = bank.filter((w) => !taken[w] && (!id || w.indexOf(id.toLowerCase()) >= 0))[0]
      || bank.filter((w) => !taken[w])[0];
    if (!alt) return preferred;
    return id && alt.indexOf(id.toLowerCase()) >= 0 ? markPattern(alt, id) : alt;
  }
  function sortItems(L) {
    const d = sortData(L);
    if (!d) return [];
    const groups = d.bins.map((b) => d.items.filter((x) => x[1] === b[0]).map((x) => x[0]));
    const picked = [];
    const seen = {};
    groups.forEach((g) => {
      const dealt = (IR.gemTrail && IR.gemTrail.dealFrom) ? IR.gemTrail.dealFrom(L, g, 1, false) : g.slice(0, 1);
      dealt.forEach((w) => { if (!seen[w.toLowerCase()] && picked.length < 6) { seen[w.toLowerCase()] = 1; picked.push(w); } });
    });
    const rest = d.items.map((x) => x[0]).filter((w) => !seen[w.toLowerCase()]);
    const more = (IR.gemTrail && IR.gemTrail.dealFrom) ? IR.gemTrail.dealFrom(L, rest, Math.max(0, 6 - picked.length), false) : rest.slice(0, Math.max(0, 6 - picked.length));
    more.forEach((w) => { if (!seen[w.toLowerCase()] && picked.length < 6) { seen[w.toLowerCase()] = 1; picked.push(w); } });
    const roundWords = picked.slice();
    const keys = d.bins.map((b) => keyForBin(L, b, roundWords));
    return shuffle(picked).map((w) => {
      const row = d.items.filter((x) => x[0] === w)[0];
      return {
        word: w,
        bin: row ? row[1] : '',
        parts: [{ text: w, step: -1 }],
        steps: [{ want: row ? row[1] : '', choices: d.bins.map((b, i) => ({ id: b[0], label: b[1], key: keys[i] || '' })) }]
      };
    });
  }
  function sortRule(L) {
    const d = sortData(L);
    if (d && d.rule) return d.rule;
    return 'Listen again and try the other spelling.';
  }

  function modeFor(L, g, forced) {
    if (forced) return forced;
    if (!g) return null;
    if (g.type === 'beats') return DATA.B[L.key] ? DATA.B[L.key].kind : null;
    if (g.type === 'yesno') {
      if (DATA.T && DATA.T[L.key]) return 'trace';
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

  function traceWords(L) {
    const spec = DATA.T && DATA.T[L.key];
    if (spec && spec.words && spec.words.length) return spec.words.slice();
    const sort = DATA.S[L.key];
    return sort ? sort.items.map((x) => x[0]) : [];
  }
  function traceAccepts(tileLetter, slotLetter, filled) {
    if (filled) return false;
    return String(tileLetter || '').toLowerCase() === String(slotLetter || '').toLowerCase();
  }
  function playTrace(ctx, L) {
    const words = traceWords(L);
    if (!words.length) return false;
    const title = TITLE.trace;
    const dir = DIR.trace;
    const view = K.shell(ctx.app, L, {
      title: title, view: 'spellswap', count: '',
      onNext() { ctx.next(); },
      onBack() { ctx.prev(); }
    });
    const passes = [1, 2];
    const queue = [];
    passes.forEach((pass) => words.forEach((word) => queue.push({ word: word, pass: pass })));
    let i = 0;
    let token = 0;
    const results = [];

    function finish() {
      if (!teacher() && IR.tracker && IR.tracker.logEvent && results.length) {
        const ok = results.filter(Boolean).length;
        IR.tracker.logEvent({
          kind: 'activity', id: L.key + '_spell_trace', lesson: L.key, unit: L.unit,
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
      const letters = item.word.split('');
      let missed = false;
      let locked = false;
      let picked = null;
      view.setCount((i + 1) + ' of ' + queue.length);
      view.stage.innerHTML = '';

      const prompt = h('p', { class: 'u11t-prompt ss-prompt' }, dir);
      const speaker = K.speakerBtn(() => { Snd.stop(); return say(item.word); }, 'Hear the word');
      const status = h('p', { class: 'u11t-status ss-status', 'aria-live': 'polite' }, '\u00a0');
      const playArea = h('div', { class: 'ss-traceplay' + (item.pass === 2 ? ' is-memory' : '') });
      const guide = h('div', { class: 'ss-traceguide', 'aria-hidden': 'true' }, item.word);
      const slotsEl = h('div', { class: 'ss-traceslots' });
      const slots = letters.map((ch, n) => {
        const slot = h('button', {
          class: 'ss-traceslot' + (n === letters.length - 1 && ch === 'e' ? ' is-tricky' : ''),
          type: 'button', 'data-slot': String(n), 'data-letter': ch,
          'aria-label': 'Slot ' + (n + 1)
        }, h('span', { class: 'ss-traceghost' }, item.pass === 2 && !(n === letters.length - 1 && ch === 'e') ? '' : ch));
        slotsEl.append(slot);
        return slot;
      });
      const tiles = shuffle(letters.map((ch, n) => ({ ch: ch, id: n }))).map((tile, n) => {
        const b = h('button', {
          class: 'tile ss-tracetile', type: 'button',
          'data-letter': tile.ch, 'data-tile': String(tile.id),
          'aria-label': tile.ch
        }, tile.ch);
        b.style.setProperty('--rot', ((n % 5) - 2) * 4 + 'deg');
        return b;
      });
      playArea.append(guide, slotsEl);
      tiles.forEach((t) => playArea.append(t));

      const progress = h('div', { class: 'ss-progress', 'aria-hidden': 'true' });
      queue.forEach((q, n) => progress.append(h('i', { class: n < i ? 'is-done' : n === i ? 'is-now' : '' })));
      const card = h('div', { class: 'u11t-card ss-card ss-tracecard', 'data-game': 'trace', 'data-word': item.word, 'data-pass': String(item.pass) },
        progress,
        h('div', { class: 'u11t-ask ss-ask' }, speaker, prompt),
        playArea, status);
      view.stage.append(card);

      const goOn = () => {
        if (!view.scr.ok() || my !== token) return;
        i++;
        round();
      };
      view.setNext(goOn);
      view.setBack(() => { if (i > 0) { i--; round(); } else ctx.prev(); });
      view.setReplay(() => say(dir));

      function placeTiles() {
        const box = playArea.getBoundingClientRect();
        const slotBox = slotsEl.getBoundingClientRect();
        const size = Math.max(44, Math.min(64, box.width / 7));
        const spots = [];
        const cols = Math.max(2, Math.min(4, tiles.length));
        tiles.forEach((tile, n) => {
          tile.style.width = size + 'px';
          tile.style.height = size + 'px';
          const topBand = n < Math.ceil(tiles.length / 2);
          const col = n % cols;
          const x = 8 + col * ((box.width - size - 16) / Math.max(1, cols - 1));
          const y = topBand ? 6 : Math.max(slotBox.bottom - box.top + 10, box.height - size - 8);
          spots.push({ x: x, y: y });
        });
        tiles.forEach((tile, n) => {
          if (tile.classList.contains('is-placed')) return;
          tile.style.left = spots[n].x + 'px';
          tile.style.top = spots[n].y + 'px';
        });
      }

      function wobble(tile) {
        tile.classList.remove('is-wobble');
        void tile.offsetWidth;
        tile.classList.add('is-wobble');
        if (K.SFX && K.SFX.tryagain) Snd.play(K.SFX.tryagain);
      }

      function filledCount() {
        return slots.filter((s) => s.classList.contains('is-filled')).length;
      }

      function tryPlace(tile, slot) {
        if (locked || !tile || tile.classList.contains('is-placed')) return false;
        const ok = slot && traceAccepts(tile.getAttribute('data-letter'), slot.getAttribute('data-letter'), slot.classList.contains('is-filled'));
        if (!ok) {
          missed = true;
          wobble(tile);
          tile.classList.remove('is-picked');
          picked = null;
          return false;
        }
        tile.classList.add('is-placed');
        tile.classList.remove('is-picked');
        tile.hidden = true;
        slot.classList.add('is-filled');
        slot.querySelector('.ss-traceghost').textContent = tile.getAttribute('data-letter');
        picked = null;
        if (K.SFX && K.SFX.tap) Snd.play(K.SFX.tap);
        if (filledCount() === slots.length) {
          locked = true;
          card.classList.add('ss-done');
          if (progress.children[i]) progress.children[i].className = 'is-done';
          results.push(!missed);
          record(L, 'trace', { word: item.word, pass: item.pass, firstTry: !missed });
          say(item.word).then(() => { if (view.scr.ok() && my === token) goOn(); });
        }
        return true;
      }

      slots.forEach((slot) => {
        slot.addEventListener('click', () => {
          if (!picked) return;
          tryPlace(picked, slot);
        });
      });

      tiles.forEach((tile) => {
        tile.addEventListener('click', () => {
          if (locked || tile.classList.contains('is-placed')) return;
          if (picked === tile) {
            const next = slots.filter((s) => !s.classList.contains('is-filled'))[0];
            tryPlace(tile, next);
            return;
          }
          tiles.forEach((t) => t.classList.remove('is-picked'));
          picked = tile;
          tile.classList.add('is-picked');
        });
      });

      requestAnimationFrame(() => { if (view.scr.ok()) placeTiles(); });
      const begin = () => {
        if (!view.scr.ok() || my !== token) return;
        say(dir).then(() => {
          if (!view.scr.ok() || my !== token) return null;
          if (item.pass === 2) return say(item.word);
          return null;
        });
      };
      if (IR.startPageAudio) IR.startPageAudio(begin); else begin();
    }
    round();
    return true;
  }

  function playSortBoard(ctx, L) {
    const items = sortItems(L);
    if (!items.length) return false;
    const view = K.shell(ctx.app, L, {
      title: TITLE.sort, view: 'spellswap', count: '',
      onNext() { ctx.next(); },
      onBack() { ctx.prev(); }
    });
    const bins = items[0].steps[0].choices;
    const need = {};
    items.forEach((it) => { need[it.bin] = (need[it.bin] || 0) + 1; });
    const placed = {};
    bins.forEach((b) => { placed[b.id] = []; });
    let i = 0;
    let locked = false;
    const rule = sortRule(L);

    function finish() { ctx.next(); }

    function draw() {
      if (!view.scr.ok()) return;
      if (i >= items.length) { finish(); return; }
      const item = items[i];
      view.setCount((i + 1) + ' of ' + items.length);
      view.stage.innerHTML = '';
      const status = h('p', { class: 'u11t-status ss-status', 'aria-live': 'polite' }, '\u00a0');
      const speaker = K.speakerBtn(() => { Snd.stop(); return say(item.word); }, 'Hear the word');
      const wordEl = h('div', { class: 'ss-word ss-sortword', 'data-word': item.word }, item.word);
      const board = h('div', { class: 'ss-sortboard', style: '--ss-n:' + bins.length });
      bins.forEach((b, n) => {
        const keyWord = b.key ? keyPlain(b.key) : '';
        const pic = keyWord && IR.gemTrail && IR.gemTrail.picSrc ? IR.gemTrail.picSrc(keyWord) : '';
        const head = h('div', { class: 'ss-sorthead' },
          pic ? h('img', { class: 'ss-keypic', src: pic, alt: '' }) : null,
          keyWord ? keyWordEl(b.key) : h('span', { class: 'ss-keyword' }, b.label),
          h('span', { class: 'ss-keylab' }, b.label));
        const hear = h('button', { class: 'ss-keyhear', type: 'button', 'aria-label': 'Hear ' + (keyWord || b.label) }, 'Hear');
        hear.addEventListener('click', (ev) => {
          ev.preventDefault();
          Snd.stop();
          if (keyWord) say(keyWord); else say(b.label);
        });
        head.append(hear);
        const slots = h('div', { class: 'ss-sortslots' });
        const filled = placed[b.id] || [];
        for (let s = 0; s < (need[b.id] || 1); s++) {
          const box = h('button', {
            class: 'ss-sortslot' + (filled[s] ? ' is-filled' : ''),
            type: 'button',
            'data-bin': b.id,
            'aria-label': filled[s] ? filled[s] : ('Empty box under ' + b.label)
          }, filled[s] || '');
          box.addEventListener('click', () => {
            if (locked || filled[s]) return;
            if (b.id !== item.bin) {
              status.textContent = rule;
              box.classList.remove('is-wobble');
              void box.offsetWidth;
              box.classList.add('is-wobble');
              if (K.SFX && K.SFX.tryagain) Snd.play(K.SFX.tryagain);
              return;
            }
            locked = true;
            placed[b.id].push(item.word);
            const fly = () => {
              i++;
              locked = false;
              draw();
            };
            if (K.reduced && K.reduced()) { fly(); return; }
            const from = wordEl.getBoundingClientRect();
            const to = box.getBoundingClientRect();
            const ghost = h('div', { class: 'ss-sortfly' }, item.word);
            ghost.style.left = from.left + 'px';
            ghost.style.top = from.top + 'px';
            document.body.append(ghost);
            requestAnimationFrame(() => {
              ghost.style.transform = 'translate(' + (to.left - from.left) + 'px,' + (to.top - from.top) + 'px)';
              ghost.style.opacity = '0.2';
            });
            setTimeout(() => { ghost.remove(); fly(); }, 420);
          });
          slots.append(box);
        }
        board.append(h('div', { class: 'ss-sortcol', 'data-bin': b.id }, head, slots));
      });
      const card = h('div', { class: 'u11t-card ss-card ss-sortcard', 'data-game': 'sort', 'data-word': item.word },
        h('div', { class: 'u11t-ask ss-ask' }, speaker, h('p', { class: 'u11t-prompt ss-prompt' }, DIR.sort)),
        wordEl, board, status);
      view.stage.append(card);
      view.setReplay(() => say(DIR.sort).then(() => say(item.word)));
      view.setNext(() => { if (i < items.length) { i++; draw(); } else finish(); });
      view.setBack(() => { if (i > 0) { i--; draw(); } else ctx.prev(); });
    }
    draw();
    const begin = () => { if (view.scr.ok()) say(DIR.sort); };
    if (IR.startPageAudio) IR.startPageAudio(begin); else begin();
    return true;
  }

  function play(ctx, forced, g) {
    const L = ctx.L;
    const mode = modeFor(L, g, forced);
    if (!mode) return false;
    if (mode === 'trace') return playTrace(ctx, L);
    if (mode === 'sort') return playSortBoard(ctx, L);
    let items = mode === 'fill' ? fillItems(L) : buildItems(L);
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
      const prompt = h('p', { class: 'u11t-prompt ss-prompt' }, item.vowelPick ? 'Read the word. Which vowel says its name?' : dir);
      const src = IR.gemTrail.picSrc ? IR.gemTrail.picSrc(item.word) : '';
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
          const keyWord = c.key ? keyPlain(c.key) : '';
          const b = h('button', {
            class: 'u11t-choice ss-choice' + (keyWord ? ' ss-keycard' : ''), type: 'button',
            'data-w': c.id, 'data-n': String(n + 1),
            'aria-label': (n + 1) + '. ' + c.label + (keyWord ? ', ' + keyWord : '')
          });
          if (keyWord) {
            const pic = IR.gemTrail && IR.gemTrail.picSrc ? IR.gemTrail.picSrc(keyWord) : '';
            if (pic) b.append(h('img', { class: 'ss-keypic', src: pic, alt: '' }));
            b.append(keyWordEl(c.key));
            b.append(h('span', { class: 'ss-keylab' }, c.label));
            const hearKey = h('button', { class: 'ss-keyhear', type: 'button', 'aria-label': 'Hear ' + c.label + ' and ' + keyWord }, 'Hear');
            hearKey.addEventListener('click', (ev) => {
              ev.preventDefault();
              ev.stopPropagation();
              Snd.stop();
              say(c.label).then(() => say(keyWord));
            });
            b.append(hearKey);
          } else {
            b.append(h('span', { class: 'ss-label' }, c.label));
          }
          b.append(IR.numBadge(n + 1));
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
              status.textContent = sortRule(L);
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
            if (st.vowel && /^[aeiou]$/.test(c.id)) Snd.play('audio/phonemes/' + (c.id === 'o' ? 'oh' : c.id === 'e' ? 'ee' : c.id) + '.mp3');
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
    traceWords: traceWords,
    traceAccepts: traceAccepts,
    log() {
      try { return JSON.parse(localStorage.getItem(LOG) || 'null'); } catch (e) { return null; }
    }
  };
})();
