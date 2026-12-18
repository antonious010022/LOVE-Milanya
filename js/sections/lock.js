/* صفحة القفل: لعبة اصطياد القلوب. أول ما تجمعي العدد المطلوب بتدخلي الموقع */
(() => {
    const L = LOCK_CONFIG, G = GAME_CONFIG, arena = $('arena'), catcher = $('catcher'), card = $('card'), toastEl = $('toast'), pips = $('pips');
    document.title = L.browserTabTitle;
    $('titleText').textContent = L.pageTitle;
    $('subtitleText').textContent = G.instruction;
    $('hintText').textContent = L.hint;
    if (L.sealImage) $('seal').innerHTML = `<img src="${L.sealImage}" alt="">`;
    pips.innerHTML = '<span>💗</span>'.repeat(G.target);

    let W = 0, H = 0, x = 0, count = 0, drops = [], last = 0, spawnIn = .4, done = false;
    const size = () => { const r = arena.getBoundingClientRect(); W = r.width; H = r.height; x = x || W / 2; };
    size(); addEventListener('resize', size);
    const move = cx => { x = Math.max(22, Math.min(W - 22, cx - arena.getBoundingClientRect().left)); };
    arena.addEventListener('pointermove', e => move(e.clientX));
    arena.addEventListener('pointerdown', e => move(e.clientX));
    addEventListener('keydown', e => {
        if (e.key === 'ArrowLeft') x = Math.max(22, x - 30);
        if (e.key === 'ArrowRight') x = Math.min(W - 22, x + 30);
    });

    let tt;
    const toast = t => { toastEl.textContent = t; toastEl.classList.add('show'); clearTimeout(tt); tt = setTimeout(() => toastEl.classList.remove('show'), 1400); };
    const paint = () => [...pips.children].forEach((p, i) => p.classList.toggle('on', i < count));

    function spawn() {
        const mango = G.mangoJoke && count >= 2 && rnd() < .15;
        const el = document.createElement('div');
        el.className = 'drop';
        el.textContent = mango ? '🥭' : pick(BG_CONFIG.heartsEmojis);
        arena.appendChild(el);
        drops.push({ el, x: 20 + rnd() * (W - 40), y: -30, v: 110 + rnd() * 70 + count * 7, mango });
    }

    function got(d) {
        if (d.mango) {
            count = Math.max(0, count - 1);
            toast(G.mangoText);
            card.style.transition = 'transform .08s';
            [8, -8, 0].forEach((v, i) => setTimeout(() => card.style.transform = `translateX(${v}px)`, i * 80));
        } else {
            count++;
            catcher.style.transition = 'none';
        }
        paint();
        if (count >= G.target) win();
    }

    function win() {
        done = true;
        drops.forEach(d => d.el.remove()); drops = [];
        for (let i = 0; i < 24; i++) {
            const u = document.createElement('span');
            u.className = 'up';
            u.textContent = pick(BG_CONFIG.heartsEmojis);
            u.style.cssText = `left:${rnd() * 92}%;animation-delay:${rnd() * .6}s`;
            arena.appendChild(u);
        }
        const w = document.createElement('div');
        w.className = 'win';
        w.innerHTML = '<h2></h2><p></p><button class="btn" type="button"></button>';
        w.querySelector('h2').textContent = G.winTitle;
        w.querySelector('p').textContent = G.winText;
        const b = w.querySelector('button');
        b.textContent = G.enterButton;
        b.addEventListener('click', () => {
            card.style.transition = 'all .9s cubic-bezier(.6,-.28,.74,.05)';
            card.style.opacity = '0';
            card.style.transform = 'scale(.85) translateY(-10px)';
            setTimeout(() => { location.href = L.nextPage; }, 850);
        });
        setTimeout(() => arena.appendChild(w), 700);
    }

    function frame(t) {
        if (done) return;
        const dt = Math.min(.05, (t - last) / 1000 || 0); last = t;
        spawnIn -= dt;
        if (spawnIn <= 0) { spawn(); spawnIn = .55 + rnd() * .45; }
        const cy = H - 36;
        drops = drops.filter(d => {
            d.y += d.v * dt;
            d.el.style.transform = `translate(${d.x - 14}px,${d.y}px)`;
            if (d.y > cy - 16 && d.y < cy + 24 && Math.abs(d.x - x) < 34) { d.el.remove(); got(d); return false; }
            if (d.y > H) { d.el.remove(); return false; }
            return true;
        });
        catcher.style.transform = `translateX(${x - 22}px)`;
        requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);

    // لو رجعتي بزرار الباك نبدأ من الأول
    addEventListener('pageshow', e => { if (e.persisted) location.reload(); });
})();
