/* الأحداث المقفولة بالتاريخ: كل حدث بيتحمل من ملفه جوه events/ */
(() => {
    const C = LOVE_CONFIG, EVENTS = (window.LOVE_EVENTS || []).concat(C.events || []);
    const MONTHS = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
    const fmt = d => `${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`;
    const eternal = d => `${d.getDate()}/${d.getMonth() + 1}/♾️`;
    const icon = i => i && i.startsWith('fa-') ? `<i class="fa-solid ${i}"></i>` : `<span>${i || '💗'}</span>`;
    const pad = n => String(n).padStart(2, '0'), U = C.eventCountdownUnits;

    $('evEyebrow').textContent = C.eventsEyebrow;
    $('evTitle').textContent = C.eventsTitle;
    if (!C.eventsEyebrow) $('evEyebrow').style.display = 'none';
    if (!C.eventsTitle) $('evTitle').style.display = 'none';

    // --- النافذة ---
    const modal = $('eventModal'), audio = new Audio();
    function open(ev) {
        const doodle = ev.theme === 'doodle';
        modal.querySelector('.paper').className = 'paper' + (doodle ? ' theme-doodle' : '');
        $('eventDoodle').innerHTML = doodle && window.doodleHeader ? window.doodleHeader(ev) : '';
        $('eventDoodle').querySelectorAll('.dw').forEach(reveal);
        if (window.doodleStart) window.doodleStart($('eventDoodle'));
        const g = $('eventGallery');
        g.innerHTML = '';
        const imgs = (ev.images || []).filter(Boolean);
        imgs.forEach(it => {
            const src = typeof it === 'string' ? it : it.src, cap = typeof it === 'object' ? it.caption : '';
            if (!src) return;
            const w = document.createElement('div');
            w.className = 'shot';
            w.innerHTML = `<img src="${src}" alt="${ev.title}" loading="lazy">${cap ? '<div></div>' : ''}`;
            if (cap) w.lastChild.textContent = cap;
            g.appendChild(w);
        });
        g.style.display = imgs.length ? 'flex' : 'none';
        $('eventIcon').innerHTML = icon(ev.icon);
        if (doodle) {
            $('eventTitle').innerHTML = '<span></span>';
            $('eventTitle').firstChild.textContent = ev.title;
            $('eventText').innerHTML = '';
            ev.content.split(/\n\s*\n/).forEach((t, i) => {
                const p = document.createElement('p');
                p.textContent = t; p.style.setProperty('--i', i);
                $('eventText').appendChild(p);
            });
        } else {
            $('eventTitle').textContent = ev.title;
            $('eventText').textContent = ev.content;
        }
        if (window.pauseMainPlayer) window.pauseMainPlayer();
        if (window.pauseFunSongs) window.pauseFunSongs();
        audio.pause();
        const note = $('eventNote');
        if (ev.song && ev.song.src) {
            audio.src = ev.song.src; audio.currentTime = 0; audio.play().catch(() => {});
            note.innerHTML = `<i class="fa-solid fa-heart"></i> <span></span>`;
            note.lastChild.textContent = ev.song.name || 'أغنية اللحظة دي';
            note.style.display = 'flex';
        } else note.style.display = 'none';
        modal.classList.add('open');
        modal.querySelector('.paper').scrollTop = 0;
    }
    const close = () => { modal.classList.remove('open'); audio.pause(); if (window.doodleStop) window.doodleStop(); };
    $('eventClose').addEventListener('click', close);
    modal.addEventListener('click', e => { if (e.target === modal) close(); });

    // --- الكروت ---
    const state = {};
    EVENTS.forEach(ev => {
        const d = new Date(ev.date), card = document.createElement('div');
        card.className = 'ev-card glass locked';
        card.id = 'event-' + ev.id;
        card.innerHTML = `<div class="ev-icon">${icon(ev.icon)}</div><div class="ev-title"></div>
            <div class="ev-date">${ev.recurringDate || fmt(d)}</div>
            <div class="ev-cd"><b class="d">00</b>${U.days}<span>:</span><b class="h">00</b>${U.hours}<span>:</span><b class="m">00</b>${U.minutes}<span>:</span><b class="s">00</b>${U.seconds}</div>
            <button class="btn ev-open" type="button">${C.eventOpenButtonText || 'افتحي الهدية'}</button>`;
        card.querySelector('.ev-title').textContent = ev.title;
        card.querySelector('.ev-open').addEventListener('click', () => open(ev));
        $('eventsList').appendChild(card);
        state[ev.id] = false;
    });

    // وضع المعاينة: افتحي love.html?preview وكل الأحداث بتتفتح للتجربة
    const PREVIEW = /[?&]preview/.test(location.search);
    function tick() {
        const now = PREVIEW ? Infinity : Date.now();
        EVENTS.forEach(ev => {
            const d = new Date(ev.date), t = d.getTime(), card = $('event-' + ev.id);
            if (now >= t) {
                if (state[ev.id]) return;
                state[ev.id] = true;
                card.classList.replace('locked', 'unlocked');
                card.querySelector('.ev-date').textContent = ev.recurringDate || eternal(d);
            } else {
                const r = t - now;
                card.querySelector('.d').textContent = pad(Math.floor(r / 864e5));
                card.querySelector('.h').textContent = pad(Math.floor(r / 36e5 % 24));
                card.querySelector('.m').textContent = pad(Math.floor(r / 6e4 % 60));
                card.querySelector('.s').textContent = pad(Math.floor(r / 1e3 % 60));
            }
        });
    }
    tick();
    setInterval(tick, 1000);
})();
