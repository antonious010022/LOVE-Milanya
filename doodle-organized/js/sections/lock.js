/* صفحة القفل: الباسورد + الاهتزاز + الانتقال للصفحة الرئيسية */
(() => {
    const L = LOCK_CONFIG, input = $('password'), err = $('errorMsg'), card = $('card');
    document.title = L.browserTabTitle;
    $('titleText').textContent = L.pageTitle;
    $('subtitleText').textContent = L.pageSubtitle;
    $('hintText').textContent = L.hint;
    $('unlockBtn').textContent = L.unlockButtonText;
    input.placeholder = L.passwordPlaceholder;
    if (L.sealImage) $('seal').innerHTML = `<img src="${L.sealImage}" alt="">`;

    let tries = 0;
    function unlock() {
        if (input.value.trim() === L.password) {
            err.style.display = 'none';
            card.style.transition = 'all .9s cubic-bezier(.6,-.28,.74,.05)';
            card.style.opacity = '0';
            card.style.transform = 'scale(.85) translateY(-10px)';
            setTimeout(() => { location.href = L.nextPage; }, 850);
        } else {
            tries++;
            const ex = FUN_CONFIG.wrongExtra;
            err.style.whiteSpace = 'pre-line';
            err.textContent = L.wrongPasswordMsg + (tries >= 2 && ex.length ? '\n' + ex[(tries - 2) % ex.length] : '');
            err.style.display = 'block';
            input.value = '';
            input.focus();
            card.style.transition = 'transform .08s ease';
            [10, -10, 6, 0].forEach((x, i) => setTimeout(() => card.style.transform = `translateX(${x}px)`, i * 80));
        }
    }
    $('unlockBtn').addEventListener('click', unlock);
    input.addEventListener('keydown', e => { if (e.key === 'Enter') unlock(); });

    // لو رجعت بزرار الباك
    addEventListener('pageshow', e => {
        if (e.persisted) {
            card.style.cssText = '';
            input.value = '';
            err.style.display = 'none';
        }
    });
})();
