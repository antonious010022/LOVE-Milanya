/* الخلفية المتحركة: قلوب طايرة + نجوم + "بحبك" بكل اللغات + قلوب عند اللمس */
(() => {
    const C = BG_CONFIG, lock = !!$('lockCard');
    const add = (cls, parent) => { const d = document.createElement('div'); d.className = cls; parent.appendChild(d); return d; };

    const fx = $('bgFx');
    for (let i = 0; i < (lock ? C.lockHeartsCount : C.loveHeartsCount); i++) {
        const spark = i % 4 === 0, e = add('fx-item', fx);
        e.textContent = spark ? C.sparkEmoji : pick(C.heartsEmojis);
        e.style.cssText = `left:${rnd() * 100}%;font-size:${spark ? 10 + rnd() * 8 : 16 + rnd() * 30}px;--dx:${rnd() * 100 - 50}px;--rot:${rnd() * 80 - 40}deg;animation-duration:${12 + rnd() * 14}s;animation-delay:-${rnd() * 20}s`;
    }

    const st = $('stars');
    for (let i = 0; i < (lock ? C.lockStarsCount : C.loveStarsCount); i++) {
        const s = add('star', st), z = 1 + rnd() * 2;
        s.style.cssText = `width:${z}px;height:${z}px;left:${rnd() * 100}%;top:${rnd() * 100}%;animation-delay:${rnd() * 4}s;animation-duration:${3 + rnd() * 3}s`;
    }

    const ww = $('bgWords');
    if (ww) for (let i = 0; i < C.loveWordsCount; i++) {
        const w = add('word', ww);
        w.textContent = C.loveWords[i % C.loveWords.length];
        w.style.cssText = `top:${rnd() * 95}%;left:${rnd() * 85}%;font-size:${1 + rnd() * 1.1}em;--r:${rnd() * 16 - 8}deg;animation-duration:${5 + rnd() * 4}s;animation-delay:${rnd() * 5}s`;
    }

    document.addEventListener('pointerdown', e => {
        if (e.target.closest('button,input,a,.tl-photo,.overlay')) return;
        for (let i = 0; i < 4; i++) {
            const h = document.createElement('span');
            h.className = 'tap-heart';
            h.textContent = pick(C.heartsEmojis);
            h.style.cssText = `left:${e.clientX + rnd() * 40 - 20}px;top:${e.clientY}px;font-size:${18 + rnd() * 20}px;--x:${rnd() * 60 - 30}px;animation-delay:${i * .07}s`;
            document.body.appendChild(h);
            setTimeout(() => h.remove(), 2200);
        }
    });
})();
