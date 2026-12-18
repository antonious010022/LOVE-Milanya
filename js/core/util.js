/* أدوات مشتركة بين الصفحتين */
const $ = id => document.getElementById(id);
const rnd = Math.random;
const pick = a => a[Math.floor(rnd() * a.length)];
const reveal = (() => {
    const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && e.target.classList.add('in')), { threshold: .2 });
    return el => io.observe(el);
})();
