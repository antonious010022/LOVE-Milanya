/* حاجات ظريفة: بوس على القلب، مطر قلوب، فقاعات كلام، عنوان التبويب */
(() => {
    const F = FUN_CONFIG, heart = $('heroHeart'), title = document.title;

    // بوس: كل دوسة رسالة + عداد
    let kisses = 0, held = false, timer;
    heart.addEventListener('click', e => {
        if (held) { held = false; return; }
        $('kiss').textContent = `💋 ${++kisses} ${F.kissCounterText}`;
        pop(F.kissMessages[(kisses - 1) % F.kissMessages.length], e.clientX, e.clientY - 20);
    });
    // دوسة طويلة: مطر قلوب
    const rain = () => {
        held = true;
        pop(F.rainMessage, innerWidth / 2, innerHeight / 3);
        for (let i = 0; i < 45; i++) setTimeout(() => {
            const d = document.createElement('div');
            d.className = 'confetti';
            d.textContent = pick(BG_CONFIG.heartsEmojis);
            d.style.cssText = `left:${rnd() * 100}%;font-size:${16 + rnd() * 26}px;animation-duration:${2.5 + rnd() * 2.5}s`;
            document.body.appendChild(d);
            setTimeout(() => d.remove(), 5500);
        }, i * 70);
    };
    // على الموبايل الضغطة الطويلة بتفتح قايمة المتصفح وتلغي اللمسة، فبنشغّل المطر من الحدثين
    let fired = false;
    heart.addEventListener('pointerdown', () => { fired = false; clearTimeout(timer); timer = setTimeout(() => { fired = true; rain(); }, 550); });
    ['pointerup', 'pointercancel'].forEach(ev => heart.addEventListener(ev, () => clearTimeout(timer)));
    heart.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') clearTimeout(timer); });
    heart.addEventListener('contextmenu', e => { e.preventDefault(); clearTimeout(timer); if (!fired) { fired = true; rain(); } });

    function pop(text, x, y) {
        const p = document.createElement('span');
        p.className = 'tap-heart pop';
        p.textContent = text;
        p.style.cssText = `left:${x}px;top:${y}px;--x:${rnd() * 40 - 20}px`;
        document.body.appendChild(p);
        setTimeout(() => p.remove(), 2200);
    }

    // فقاعة كلام لما تسكتي شوية
    const b = document.createElement('div');
    b.className = 'bubble';
    document.body.appendChild(b);
    let last = Date.now();
    ['pointerdown', 'scroll', 'keydown'].forEach(ev => addEventListener(ev, () => last = Date.now(), { passive: true }));
    setInterval(() => {
        if (document.hidden || Date.now() - last < F.idleSeconds * 1000) return;
        last = Date.now();
        b.textContent = pick(F.idleBubbles);
        b.classList.add('show');
        setTimeout(() => b.classList.remove('show'), 5000);
    }, 3000);

    // لما تسيبي التبويب
    document.addEventListener('visibilitychange', () => { document.title = document.hidden ? F.awayTitle : title; });
})();
