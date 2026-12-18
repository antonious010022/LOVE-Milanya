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
        const fluff = Array.from({ length: 9 }, (_, i) => `<i class="wk-fluff" style="top:${8 + (i * 37) % 80}%;--s:${5 + (i * 3) % 9}px;animation-duration:${5 + (i * 7) % 6}s;animation-delay:-${(i * 13) % 9}s"></i>`).join('');
        const hearts = ['💗', '💕', '💖'].map((h, i) => `<span class="wk-heart" style="animation-delay:${i * 1.3}s">${h}</span>`).join('');
        return `<div class="dw dw-walk" style="--ar:${w.W}/${w.H}"><div class="dw-box">
            <div class="wk-bg" style="background-image:url(${w.bg})"></div>${fluff}<i class="wk-shadow"></i>
            <img class="wk-couple" src="${w.couple}" alt="" draggable="false"><i class="wk-haze"></i>${hearts}</div></div>`;
    }

    window.doodleHeader = ev => {
        const list = ev.scenes || [{ type: 'walk' }, { type: 'hands' }, { type: 'propose' }, { type: 'eyes' }, { type: 'dance' }];
        return FILTER + list.map(s => s.type === 'walk' ? walk() : scene(s.type)).join('');
    };
})();
