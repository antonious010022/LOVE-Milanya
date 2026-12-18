مشروع "رسالة تحت النجوم" — دليل سريع
====================================

افتحي index.html (لعبة القلوب بدل الباسورد) وبعدها بتدخلي love.html.
لمعاينة الأحداث قبل ميعادها: افتحي love.html?preview

الهيكل
------
index.html, love.html      → الصفحتين
js/config.js               → كل النصوص والإعدادات (القلوب، الأغاني كلها في playlist، المفاجآت، اللعبة)
events/                    → كل حدث في ملف: event-hayter.js / event-kebert-sana.js / event-bel-ain.js
css/                       → base / lock / love / doodle / funsongs
js/core/                   → util / bg / fun   (أدوات، الخلفية، المفاجآت)
js/sections/               → lock / hero / countdown / timeline / events / letter / music
js/doodle/                 → doodle.js (مشاهد الصور في حدث هيطير من تاني) + runner-art.js
photos/                    → صورك

الأغاني
-------
كلها في playlist جوه config.js. fun: true = أغنية فرفشة. message = رسالة بتطلع لما تشتغل.
الشريط الثابت تحت: دوسي على الطريق والاتنين بيجروا، وزرار 🎶 بيفتح كل الأغاني.

حدث جديد
--------
1) انسخي أي ملف حدث جوه events/ باسم جديد وعدّلي فيه (id مختلف).
2) في love.html زوّدي سطر <script src="events/اسم-الملف.js"></script> تحت سطور الأحداث.

صور حدث "هيطير من تاني": scenes في event-hayter.js، وكل صورة ليها delay (ثواني من فتح الحدث).
