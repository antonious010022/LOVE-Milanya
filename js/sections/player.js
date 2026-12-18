/* مشغل الموسيقى */
(() => {
    const list = LOVE_CONFIG.playlist, disc = $('disc'), play$ = $('playBtn');
    let idx = 0, playing = false, blocked = false;   // blocked = حدث مفتوح، فالمشغل الرئيسي ميشتغلش
    const audio = new Audio();
    if (LOVE_CONFIG.discImage) disc.innerHTML = `<img src="${LOVE_CONFIG.discImage}" alt="">`;
    if (!list.length) {
        $('songName').textContent = 'أضيفي أغانيك في config.js ✨';
        play$.disabled = true; play$.style.opacity = .4;
        return;
    }
    const load = i => {
        idx = i; audio.src = list[i].src;
        $('songName').textContent = list[i].name;
        $('songNum').textContent = `${i + 1}/${list.length}`;
        $('progressFill').style.width = '0%';
    };
    const play = () => audio.play().then(() => {
        if (blocked) { audio.pause(); return; }
        playing = true; play$.innerHTML = '<i class="fa-solid fa-pause"></i>'; disc.classList.add('spin');
    }).catch(() => {});
    const pause = () => {
        audio.pause(); playing = false; play$.innerHTML = '<i class="fa-solid fa-play"></i>'; disc.classList.remove('spin');
    };
    const go = i => { load((i + list.length) % list.length); if (playing) play(); };
    window.pauseMainPlayer = () => { blocked = true; pause(); };   // بيتنادى لما تفتحي أي حدث

    play$.addEventListener('click', () => { blocked = false; playing ? pause() : play(); });
    $('nextBtn').addEventListener('click', () => { blocked = false; go(idx + 1); });
    $('prevBtn').addEventListener('click', () => { blocked = false; go(idx - 1); });
    audio.addEventListener('ended', () => go(idx + 1));
    audio.addEventListener('timeupdate', () => { if (audio.duration) $('progressFill').style.width = audio.currentTime / audio.duration * 100 + '%'; });
    $('progressBar').addEventListener('click', e => {
        const r = e.currentTarget.getBoundingClientRect();
        if (audio.duration) audio.currentTime = (e.clientX - r.left) / r.width * audio.duration;
    });

    load(0);
    play(); // تشغيل تلقائي، ولو المتصفح منعه يشتغل مع أول لمسة
    const once = () => { if (!playing && !blocked) play(); };
    ['click', 'touchstart', 'keydown'].forEach(ev => document.addEventListener(ev, once, { once: true }));
})();
