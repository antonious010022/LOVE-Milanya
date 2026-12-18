/* العدّاد التصاعدي + الذكرى السنوية + شاشة الاحتفال */
(() => {
    const C = LOVE_CONFIG;
    $('cdEyebrow').textContent = C.countdownEyebrow;
    $('cdTitle').textContent = C.countdownTitle;
    $('cdNote').textContent = C.countdownNote;
    $('anniversaryBadge').textContent = C.anniversaryBadgeText;
    $('annivTitle').textContent = C.anniversaryOverlayTitle;
    $('annivText').textContent = C.anniversaryOverlayText;
    $('annivClose').textContent = C.anniversaryCloseText;
    const L = C.countdownLabels;
    $('cdLabelDays').textContent = L.days; $('cdLabelHours').textContent = L.hours;
    $('cdLabelMinutes').textContent = L.minutes; $('cdLabelSeconds').textContent = L.seconds;

    const start = new Date(C.startDate).getTime();
    const sd = new Date(C.startDate);
    const anniv = C.anniversaryDate ? new Date(C.anniversaryDate).getTime() : new Date(sd.setFullYear(sd.getFullYear() + 1)).getTime();
    const pad = n => String(n).padStart(2, '0');

    function celebrate() {
        $('annivOverlay').classList.add('open');
        const icons = ['💗', '💖', '✨', '🎉', '💕', '🩷'];
        for (let i = 0; i < 40; i++) setTimeout(() => {
            const e = document.createElement('div');
            e.className = 'confetti';
            e.textContent = pick(icons);
            e.style.cssText = `left:${rnd() * 100}%;font-size:${14 + rnd() * 16}px;animation-duration:${3 + rnd() * 2.5}s`;
            document.body.appendChild(e);
            setTimeout(() => e.remove(), 6000);
        }, i * 80);
    }
    $('annivClose').addEventListener('click', () => $('annivOverlay').classList.remove('open'));

    function update() {
        const now = Date.now(), d = now - start;
        if (d < 0) return;
        $('cdDays').textContent = pad(Math.floor(d / 864e5));
        $('cdHours').textContent = pad(Math.floor(d / 36e5 % 24));
        $('cdMinutes').textContent = pad(Math.floor(d / 6e4 % 60));
        $('cdSeconds').textContent = pad(Math.floor(d / 1e3 % 60));
        const sb = $('cdSeconds').parentElement; sb.classList.remove('tick'); void sb.offsetWidth; sb.classList.add('tick');
        if (now >= anniv) $('anniversaryBadge').classList.add('show');
        if (now >= anniv && now < anniv + 864e5 && !sessionStorage.getItem('annivShown')) {
            sessionStorage.setItem('annivShown', '1');
            celebrate();
        }
    }
    update();
    setInterval(update, 1000);
})();
