مشروع "رسالة تحت النجوم" — التصميم الجديد (ورد + قلوب 💗)
=========================================================

الهيكل (كل حاجة في فولدر بتاعها):

  index.html            → صفحة القفل
  love.html             → الصفحة الرئيسية

  css/                  → كل الستايل
    base.css  lock.css  love.css  doodle.css

  js/
    config.js           → كل النصوص والإعدادات (ابدئي منه)
    core/               → حاجات عامة: util.js  bg.js  fun.js
    sections/           → كل قسم في ملف: hero  countdown  timeline  events  letter  player  lock
    doodle/             → الدودل: doodle.js (المشاهد المتحركة) + doodle-art.js (رسوماتك الأصلية، متعدّلوش)

  events/               → كل حدث في ملف لوحده
    event-hayter.js         (هيطير من تاني)
    event-kebert-sana.js    (كبرت سنة)
    event-bel-ain.js        (بالعين ولا الايدين)
    _old/                   → نسخ قديمة مش مستخدمة (event-3 نسخة مكررة من event-bel-ain)

  photos/               → حطي صورك هنا بنفس الأسامي اللي في config.js وملفات الأحداث
                          (مثلاً photos/IMG-20260329-WA0064.jpg)

إزاي تضيفي حدث جديد؟
1) انسخي أي ملف حدث جوه events/ باسم جديد (مثلاً event-4.js) وعدّلي جواه (id لازم يكون مختلف، مثلاً "ev4").
2) في love.html زوّدي سطر:  <script src="events/event-4.js"></script>
   تحت سطور الأحداث اللي موجودة.

ملحوظات:
- عدد القلوب الطايرة في js/config.js (loveHeartsCount / lockHeartsCount).
- القلوب بتطلع كمان مكان ما تلمسي أي حتة في الشاشة، وعلى الصور بتطلع قلوب + رسايل.
- الصور في أي حدث بتتكتب كده: { src: "photos/اسم-الصورة.jpg", caption: "..." }

ستايل الدودل: أي حدث فيه  theme: "doodle"  بياخد الشكل المتحرك.
المشاهد بتتبني من رسوماتك الأصلية في js/doodle/doodle-art.js (كلماتها هي اللي في الرسمة نفسها).
لو عايزة مشهد برسم الكود وكلماتك إنتِ، حطي فيه  art: false.
