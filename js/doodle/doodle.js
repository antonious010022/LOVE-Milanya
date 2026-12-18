/* مشاهد الدودل: بتتبني من الرسومات المقصوصة من صورك (doodle-art.js) + مشهد المشي (walk-art.js) */
(() => {
    const FILTER = `<svg width="0" height="0" style="position:absolute"><filter id="boil"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="2" seed="1"><animate attributeName="seed" values="1;2;3;4" dur=".8s" calcMode="discrete" repeatCount="indefinite"/></feTurbulence><feDisplacementMap in="SourceGraphic" scale="3.5"/></filter></svg>`;
    const CLS = { word: 'dw-w', heart: 'dw-heart', spark: 'dw-spark', float: 'dw-float', art: 'dw-hands', woman: 'dw-woman', man: 'dw-man', brow: 'dw-brow', eye: 'dw-eye', couple: 'dw-couple' };

    // مشاهد الصور المقصوصة: كل كلمة ورسمة لوحدها وبتتحرك لوحدها
    function scene(type) {
        const s = (window.DOODLE_ART || {})[type];
        if (!s) return '';
        let wi = 0, hi = 0;
        const imgs = s.layers.map(L => {
            const v = L.kind === 'word' ? `--i:${wi++}` : `--d:${(1 + hi++ * .3).toFixed(1)}s`;
            return `<img class="dw-l ${CLS[L.kind] || ''}" src="${L.src}" alt="" draggable="false" style="left:${L.x / s.W * 100}%;top:${L.y / s.H * 100}%;width:${L.w / s.W * 100}%;${v}">`;
        }).join('');
        return `<div class="dw sc-${type}" style="--ar:${s.W}/${s.H};--bg:${s.bg}"><div class="dw-box">${imgs}</div></div>`;
    }

    // مشهد المشي: الاتنين بيمشوا والخلفية بتتحرك وراهم + زغب وقلوب
    function walk() {
        const w = window.WALK_ART;
        if (!w) return '';
        return `<div class="dw dw-walk" style="--ar:${w.W}/${w.H}"><div class="dw-box">
            <div class="wk-bg" style="background-image:url(${w.bg})"></div>
            <img class="wk-couple" src="${w.couple}" alt="" draggable="false"><i class="wk-haze"></i></div></div>`;
    }

    // مشهد صورة: كارت بحركة بسيطة، وقلوب لو hearts:true
    function story(s) {
        const hearts = s.hearts ? ['💗', '💕', '💖'].map((h, i) => `<span class="st-heart" style="left:${40 + i * 10}%;animation-delay:${i * 1.2}s">${h}</span>`).join('') : '';
        const wait = s.delay > 0;   // delay = بعد كام ثانية من فتح الحدث تظهر الصورة
        return `<div class="dw dw-story${wait ? ' wait' : ''}" data-delay="${s.delay || 0}" style="--ar:1051/960;--bg:#8d8f3c"><div class="dw-box"><img class="st-img" src="${s.src}" alt="" draggable="false"><div class="st-wait"><span>💗</span></div>${hearts}</div></div>`;
    }

    // مؤقتات ظهور الصور: بتبدأ من لحظة فتح الحدث وبتتصفّر لما تقفلي الحدث
    let timers = [];
    window.doodleStop = () => { timers.forEach(clearTimeout); timers = []; };
    window.doodleStart = root => {
        window.doodleStop();
        root.querySelectorAll('.dw.wait').forEach(el => {
            timers.push(setTimeout(() => el.classList.remove('wait'), (+el.dataset.delay || 0) * 1000));
        });
    };

    window.doodleHeader = ev => {
        const list = ev.scenes || [{ type: 'walk' }, { type: 'hands' }, { type: 'propose' }, { type: 'eyes' }, { type: 'dance' }];
        return FILTER + list.map(s => s.type === 'walk' ? walk() : s.type === 'img' ? story(s) : scene(s.type)).join('');
    };
})();
