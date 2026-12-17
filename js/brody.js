(function () {
    var root  = document.querySelector('.brody');
    var block = document.querySelector('.brody__block');
    if (!root) return;

    // Wählt zufällig einen Eintrag, aber nie den zuletzt gezeigten
    function pickDifferent(list, storageKey) {
        var last = null;
        try { last = localStorage.getItem(storageKey); } catch (e) {}

        var pool = list.filter(function (v) { return v !== last; });
        var pick = pool[Math.floor(Math.random() * pool.length)];

        try { localStorage.setItem(storageKey, pick); } catch (e) {}
        return pick;
    }

    // Schriftpaar: 1 ist der Standard und braucht keine Klasse
    var font = pickDifferent(['1', '2', '3', '4', '5', '6'], 'brodyFont');
    if (font !== '1') {
        root.classList.add('brody--f' + font);
    }

    // Zettel: a ist der Standard und braucht keine Klasse
    if (block) {
        var variant = pickDifferent(['a', 'b', 'c', 'd'], 'brodyVariant');
        if (variant !== 'a') {
            block.classList.add('brody__block--' + variant);
        }
    }
})();