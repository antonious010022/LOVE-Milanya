/* كل الأغاني (الرومانسية + الفرفوشة) في الدوك الثابت. الطريق: دوسي أو اسحبي والاتنين بيجروا للحتة */
(() => {
    const F = FUN_SONGS_CONFIG;
    const songs = (LOVE_CONFIG.playlist || []).filter(s => s.src).map(s => ({ ...s, fun: !!s.fun }))
        .concat((F.songs || []).filter(s => s.src).map(s => ({ ...s, fun: true })));
    const dock = $('dock'), road = $('road'), runner = $('runner'), disc = $('dockDisc'), list = $('fnList'), toastEl = $('dockToast'), audio = new Audio();
    if (!songs.length) { dock.style.display = 'none'; return; }
    $('fnTitle').textContent = F.title;
    runner.src = window.RUNNER_ART || 'data:image/gif;base64,R0lGODlhAQABAAAAACw=';
    if (LOVE_CONFIG.discImage) disc.innerHTML = `<img src="${LOVE_CONFIG.discImage}" alt="" decoding="async">`;

    let idx = -1, playing = false, blocked = false, dragging = false, cards = [], tt;
    const fmt = t => isFinite(t) ? Math.floor(t / 60) + ':' + String(Math.floor(t % 60)).padStart(2, '0') : '0:00';
    const toast = t => { toastEl.textContent = t; toastEl.classList.add('show'); clearTimeout(tt); tt = setTimeout(() => toastEl.classList.remove('show'), Math.min(7000, 2600 + t.length * 45)); };

    songs.forEach((s, i) => {
        const el = document.createElement('div');
        el.className = 'trk';
        el.innerHTML = '<button class="trk-play" type="button" aria-label="تشغيل">▶</button><div class="trk-info"><b></b><span></span><div class="eq"><i></i><i></i><i></i><i></i><i></i></div></div>';
        el.querySelector('b').textContent = (s.fun ? '🪩 ' : '') + s.name;
        el.querySelector('span').textContent = s.note || '';
        el.querySelector('button').addEventListener('click', () => { blocked = false; i === idx && playing ? pause() : play(i); });
        list.appendChild(el);
        cards.push({ el, btn: el.querySelector('button') });
    });

    function paint() {
        cards.forEach((c, i) => { const on = i === idx && playing; c.el.classList.toggle('on', on); c.btn.textContent = on ? '❚❚' : '▶'; });
        $('playBtn').textContent = playing ? '❚❚' : '▶';
        runner.classList.toggle('walking', playing);
        disc.classList.toggle('spin', playing);
        dock.classList.toggle('dj-on', playing);
        dock.classList.toggle('dj-fast', playing && idx >= 0 && songs[idx].fun);
    }
    function load(i) {
        idx = i; audio.src = songs[i].src;
        $('nowName').textContent = songs[i].name; $('nowNum').textContent = `${i + 1}/${songs.length}`;
        $('roadFill').style.width = '0'; runner.style.left = '0'; $('rtCur').textContent = '0:00'; $('rtDur').textContent = '0:00';
    }
    let lastMsg = -1;
    function play(i, silent) {
        if (i !== undefined && i !== idx) load(i);
        audio.play().then(() => {
            if (blocked) { audio.pause(); return; }
            playing = true; paint();
            // رسالة الأغنية: message بتاعتها، وللفرفشة لو مفيش بتطلع danceText
            const msg = songs[idx].message || (songs[idx].fun ? F.danceText : '');
            if (!silent && msg && idx !== lastMsg) toast(msg);
            if (!silent) lastMsg = idx;
        }).catch(() => {});
    }
    function pause() { audio.pause(); playing = false; paint(); }
    window.pauseMainPlayer = window.pauseFunSongs = () => { blocked = true; pause(); };   // بيتنادوا لما تفتحي حدث

    $('playBtn').addEventListener('click', () => { blocked = false; playing ? pause() : play(idx < 0 ? 0 : undefined); });
    $('nextBtn').addEventListener('click', () => { blocked = false; load((idx + 1) % songs.length); play(); });
    $('prevBtn').addEventListener('click', () => { blocked = false; load((idx - 1 + songs.length) % songs.length); play(); });
    audio.addEventListener('ended', () => { load((idx + 1) % songs.length); play(); });
    audio.addEventListener('loadedmetadata', () => { $('rtDur').textContent = fmt(audio.duration); });

    // قايمة كل الأغاني
    const toggleList = e => { e.stopPropagation(); dock.classList.toggle('open'); };
    $('listBtn').addEventListener('click', toggleList);
    $('nowBox').addEventListener('click', toggleList);
    document.addEventListener('pointerdown', e => { if (!dock.contains(e.target)) dock.classList.remove('open'); });

    // الطريق: الجري للحتة اللي تدوسي عليها
    function setPos(r) { const p = r * 100 + '%'; runner.style.left = p; $('roadFill').style.width = p; }
    audio.addEventListener('timeupdate', () => { if (!dragging && audio.duration) { setPos(audio.currentTime / audio.duration); $('rtCur').textContent = fmt(audio.currentTime); } });
    function seek(e, run) {
        if (!isFinite(audio.duration)) return;
        const b = road.getBoundingClientRect(), r = Math.max(0, Math.min(1, (e.clientX - b.left) / b.width));
        const prev = parseFloat(runner.style.left) || 0;
        runner.classList.toggle('flip', r * 100 < prev);
        if (run) { runner.classList.add('running'); clearTimeout(seek.t); seek.t = setTimeout(() => runner.classList.remove('running', 'flip'), 650); }
        setPos(r); audio.currentTime = r * audio.duration; $('rtCur').textContent = fmt(audio.currentTime);
        if (!playing && !blocked) play();
    }
    road.addEventListener('pointerdown', e => { blocked = false; dragging = true; road.setPointerCapture(e.pointerId); seek(e, true); });
    road.addEventListener('pointermove', e => { if (dragging) { runner.classList.add('drag'); seek(e, false); } });
    ['pointerup', 'pointercancel'].forEach(t => road.addEventListener(t, () => { dragging = false; runner.classList.remove('drag'); }));

    // تشغيل تلقائي زي الأول، ولو المتصفح منع بيشتغل مع أول لمسة
    load(0); play(undefined, true);
    ['click', 'touchstart', 'keydown'].forEach(ev => document.addEventListener(ev, () => { if (!playing && !blocked) play(undefined, true); }, { once: true }));
    paint();
})();
