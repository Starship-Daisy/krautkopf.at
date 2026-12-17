(function () {
    var block = document.querySelector('.brody__block');
    if (!block) return;

    var variants = ['a', 'b', 'c', 'd'];
    var last = null;

    try { last = localStorage.getItem('brodyVariant'); } catch (e) {}

    var pool = variants.filter(function (v) { return v !== last; });
    var pick = pool[Math.floor(Math.random() * pool.length)];

    // A ist der Standard und braucht keine Klasse
    if (pick !== 'a') {
        block.classList.add('brody__block--' + pick);
    }

    try { localStorage.setItem('brodyVariant', pick); } catch (e) {}
})();