/* لحظاتنا: صور بولارويد + قلوب ورسايل لما تدوسي على الصورة */
(() => {
    const C = LOVE_CONFIG, list = $('timelineList');
    $('tlEyebrow').textContent = C.timelineEyebrow;
    $('tlTitle').textContent = C.timelineTitle;
    const msgs = C.photoTapMessages || [], hearts = ['💗', '💕', '❤️', '💖', '🩷', '😍'];

    C.timeline.forEach(it => {
        const el = document.createElement('div');
        el.className = 'tl-item';
        el.innerHTML = `<div class="polaroid">
            <div class="tl-photo ${it.img ? '' : 'no-img'}">${it.img ? `<img src="${it.img}" alt="ذكرى" loading="lazy" decoding="async">` : '<i class="fa-solid fa-heart"></i>'}</div>
            ${it.date ? `<div class="tl-date">${it.date}</div>` : ''}
            <div class="tl-caption">${it.caption}</div></div>`;
        list.appendChild(el);
        reveal(el);
    });

    function heartBurst(box, x, y) {
        const n = 5 + Math.floor(rnd() * 3);
        for (let i = 0; i < n; i++) {
            const h = document.createElement('span');
            h.className = 'hb';
            h.textContent = pick(hearts);
            h.style.cssText = `font-size:${18 + rnd() * 22}px;left:${x + rnd() * 60 - 30}px;top:${y + rnd() * 30 - 15}px;--x:${rnd() * 70 - 35}px;--r:${rnd() * 40 - 20}deg;animation-duration:${1.8 + rnd() * 1.2}s;animation-delay:${rnd() * .15}s`;
            box.appendChild(h);
            setTimeout(() => h.remove(), 3200);
        }
    }
    function textBurst(box, x, y) {
        if (!msgs.length) return;
        const t = document.createElement('span');
        t.className = 'tb';
        t.textContent = pick(msgs);
        t.style.cssText = `left:${x}px;top:${y - 26}px;--x:${rnd() * 40 - 20}px;--r:${rnd() * 10 - 5}deg;animation-duration:2.1s`;
        box.appendChild(t);
        setTimeout(() => t.remove(), 3200);
    }
    document.querySelectorAll('.tl-photo').forEach(p => {
        let taps = 0, timer;
        p.addEventListener('click', e => {
            const r = p.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
            heartBurst(p, x, y);
            clearTimeout(timer);
            if (++taps >= 2) { textBurst(p, x, y); taps = 0; }
            timer = setTimeout(() => taps = 0, 700);
        });
    });
})();
