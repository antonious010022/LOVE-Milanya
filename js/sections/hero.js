/* الافتتاحية: صورة القلب + العنوان + الآلة الكاتبة */
(() => {
    const C = LOVE_CONFIG;
    document.title = C.browserTabTitle;
    $('heroEyebrow').textContent = C.heroEyebrow;
    $('heroTitle').textContent = C.heroTitle;
    if (C.heroImage) $('heroImg').innerHTML = `<img src="${C.heroImage}" alt="">`;
    const el = $('heroTypewriter'), t = C.heroTypewriter;
    let i = 0;
    (function step() {
        if (i > t.length) return;
        el.textContent = t.slice(0, i++);
        el.insertAdjacentHTML('beforeend', '<span class="cursor"></span>');
        setTimeout(step, 45);
    })();
    $('scrollCue').addEventListener('click', () => $('timelineSection').scrollIntoView({ behavior: 'smooth' }));
})();
