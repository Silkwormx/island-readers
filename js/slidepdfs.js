/* Every materials/unitN/LessonN.N_Slides.pdf on disk. The slideshow button offers only these. */
(function () {
  const LIST = [
    'materials/unit1/Lesson1.1_Slides.pdf',
    'materials/unit1/Lesson1.2_Slides.pdf',
    'materials/unit1/Lesson1.3_Slides.pdf',
    'materials/unit1/Lesson1.4_Slides.pdf',
    'materials/unit10/Lesson10.1_Slides.pdf',
    'materials/unit10/Lesson10.2_Slides.pdf',
    'materials/unit11/Lesson11.1_Slides.pdf',
    'materials/unit11/Lesson11.2_Slides.pdf',
    'materials/unit12/Lesson12.1_Slides.pdf',
    'materials/unit12/Lesson12.2_Slides.pdf',
    'materials/unit12/Lesson12.3_Slides.pdf',
    'materials/unit13/Lesson13.1_Slides.pdf',
    'materials/unit13/Lesson13.2_Slides.pdf',
    'materials/unit13/Lesson13.3_Slides.pdf',
    'materials/unit14/Lesson14.1_Slides.pdf',
    'materials/unit14/Lesson14.2_Slides.pdf',
    'materials/unit15/Lesson15.1_Slides.pdf',
    'materials/unit15/Lesson15.2_Slides.pdf',
    'materials/unit15/Lesson15.3_Slides.pdf',
    'materials/unit16/Lesson16.1_Slides.pdf',
    'materials/unit16/Lesson16.2_Slides.pdf',
    'materials/unit16/Lesson16.3_Slides.pdf',
    'materials/unit17/Lesson17.1_Slides.pdf',
    'materials/unit17/Lesson17.2_Slides.pdf',
    'materials/unit18/Lesson18.1_Slides.pdf',
    'materials/unit18/Lesson18.2_Slides.pdf',
    'materials/unit19/Lesson19.1_Slides.pdf',
    'materials/unit19/Lesson19.2_Slides.pdf',
    'materials/unit2/Lesson2.1_Slides.pdf',
    'materials/unit2/Lesson2.2_Slides.pdf',
    'materials/unit2/Lesson2.3_Slides.pdf',
    'materials/unit2/Lesson2.4_Slides.pdf',
    'materials/unit20/Lesson20.1_Slides.pdf',
    'materials/unit20/Lesson20.2_Slides.pdf',
    'materials/unit20/Lesson20.3_Slides.pdf',
    'materials/unit21/Lesson21.1_Slides.pdf',
    'materials/unit21/Lesson21.2_Slides.pdf',
    'materials/unit22/Lesson22.1_Slides.pdf',
    'materials/unit22/Lesson22.2_Slides.pdf',
    'materials/unit22/Lesson22.3_Slides.pdf',
    'materials/unit3/Lesson3.1_Slides.pdf',
    'materials/unit3/Lesson3.2_Slides.pdf',
    'materials/unit6/Lesson6.2_Slides.pdf',
    'materials/unit7/Lesson7.1_Slides.pdf',
    'materials/unit7/Lesson7.2_Slides.pdf',
    'materials/unit7/Lesson7.3_Slides.pdf',
    'materials/unit8/Lesson8.1_Slides.pdf',
    'materials/unit8/Lesson8.2_Slides.pdf',
    'materials/unit8/Lesson8.3_Slides.pdf',
    'materials/unit9/Lesson9.1_Slides.pdf',
    'materials/unit9/Lesson9.2_Slides.pdf',
    'materials/unit9/Lesson9.3_Slides.pdf',
    'materials/unit9/Lesson9.4_Slides.pdf',
  ];
  const HAVE = {};
  LIST.forEach(function (p) { HAVE[p] = 1; });
  function path(unit, n) { return 'materials/unit' + unit + '/Lesson' + n + '_Slides.pdf'; }
  function api() {
    const IR = window.IR;
    if (!IR) return;
    IR.slidePdf = function (unit, n) {
      if (n == null || n === '') return '';
      const href = path(unit, n);
      return HAVE[href] ? href : '';
    };
    IR.slideDecks = function (unit, lessons) {
      const out = [];
      (lessons || []).forEach(function (L) {
        const href = IR.slidePdf(unit, L.n);
        if (!href) return;
        const pic = L.art || (L.pages && L.pages[0]) || '';
        out.push({ n: L.n, title: L.title || ('Lesson ' + L.n), href: href, pic: pic });
      });
      return out;
    };
    IR.slidePdfList = LIST;
  }
  if (window.IR) api();
  else window.addEventListener('DOMContentLoaded', api);
})();
