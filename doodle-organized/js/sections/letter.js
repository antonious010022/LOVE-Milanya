/* الرسالة: محادثة بفقاعات */
(() => {
    const C = LOVE_CONFIG;
    $('letterEyebrow').textContent = C.letterEyebrow;
    $('letterTitle').textContent = C.letterTitle;
    $('letterSign').textContent = C.letterSign;
    if (C.letterAvatarImage) $('chatAvatar').innerHTML = `<img src="${C.letterAvatarImage}" alt="">`;
    let h = 9, m = 41;
    const next = () => {
        m += Math.floor(rnd() * 4) + 1;
        if (m >= 60) { m -= 60; h = (h % 12) + 1; }
        return `${h}:${String(m).padStart(2, '0')} ${h < 12 ? 'ص' : 'م'}`;
    };
    C.letterMessages.forEach(txt => {
        const p = document.createElement('p'), t = document.createElement('time');
        p.className = 'msg';
        p.textContent = txt;
        t.textContent = next();
        p.appendChild(t);
        $('msgs').appendChild(p);
        reveal(p);
    });
})();
