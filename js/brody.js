
(function () {

    function initBrody() {

        var root = document.querySelector('.brody');
        if (!root) return;

        var block = root.querySelector('.brody__block');
        var shuffleButton = root.querySelector('[data-brody-shuffle]');

        if (!block || !shuffleButton) return;

        // ==========================================
        // ZUFALLSAUSWAHL
        // ==========================================

        function pickDifferent(list, current) {

            var pool = list.filter(function (value) {
                return value !== current;
            });

            if (pool.length === 0) pool = list;

            return pool[Math.floor(Math.random() * pool.length)];
        }


        // ==========================================
        // AKTUELLE SCHRIFTVARIANTE ERMITTELN
        // ==========================================

        function getCurrentFont() {

            for (var i = 1; i <= 6; i++) {
                if (root.classList.contains('brody--f' + i)) {
                    return String(i);
                }
            }

            return '1';
        }


        // ==========================================
        // AKTUELLE ZETTELVARIANTE ERMITTELN
        // ==========================================

        function getCurrentBlockVariant() {

            var variants = ['a', 'b', 'c', 'd'];

            for (var i = 0; i < variants.length; i++) {
                if (block.classList.contains('brody__block--' + variants[i])) {
                    return variants[i];
                }
            }

            return 'a';
        }


        // ==========================================
        // SCHRIFT NEU MISCHEN
        // ==========================================

        function randomizeFont() {

            var fonts = ['1', '2', '3', '4', '5', '6'];
            var current = getCurrentFont();
            var next = pickDifferent(fonts, current);

            fonts.forEach(function (font) {
                root.classList.remove('brody--f' + font);
            });

            if (next !== '1') {
                root.classList.add('brody--f' + next);
            }
        }


        // ==========================================
        // ZETTEL NEU MISCHEN
        // ==========================================

        function randomizeBlock() {

            var variants = ['a', 'b', 'c', 'd'];
            var current = getCurrentBlockVariant();
            var next = pickDifferent(variants, current);

            variants.forEach(function (variant) {
                block.classList.remove('brody__block--' + variant);
            });

            if (next !== 'a') {
                block.classList.add('brody__block--' + next);
            }
        }


        // ==========================================
        // FARBEN
        // ==========================================

        var colors = [
            '#f2e500',
            '#1746d1',
            '#e52b38',
            '#b7f000',
            '#f47721',
            '#252525',
            '#f5ebdd',
            '#ffffff',
            '#111111',
            '#00a6a6',
            '#e5a3c7',
            '#7651a8'
        ];


        function luminance(hex) {

            var rgb = hex.match(/[a-f0-9]{2}/gi).map(function (value) {
                return parseInt(value, 16) / 255;
            });

            rgb = rgb.map(function (value) {
                return value <= 0.03928
                    ? value / 12.92
                    : Math.pow((value + 0.055) / 1.055, 2.4);
            });

            return (
                0.2126 * rgb[0] +
                0.7152 * rgb[1] +
                0.0722 * rgb[2]
            );
        }


        function contrastColor(background) {

            var light = luminance(background);

            var blackContrast = (light + 0.05) / 0.05;
            var whiteContrast = 1.05 / (light + 0.05);

            return blackContrast >= whiteContrast
                ? '#171717'
                : '#ffffff';
        }


        // ==========================================
        // NEUE FARBKOMBINATION
        // ==========================================

        function randomizeColors() {

            var pairs = [];

            colors.forEach(function (background) {
                colors.forEach(function (accent) {

                    if (background === accent) return;

                    var difference = Math.abs(
                        luminance(background) - luminance(accent)
                    );

                    if (difference >= 0.30) {
                        pairs.push({
                            background: background,
                            accent: accent
                        });
                    }
                });
            });

            var previous = root.dataset.brodyColors || '';
            var choice;
            var attempts = 0;

            do {
                choice = pairs[Math.floor(Math.random() * pairs.length)];

                attempts++;

            } while (
                choice.background + '|' + choice.accent === previous &&
                attempts < 30
            );

            var background = choice.background;
            var accent = choice.accent;

            var textColor = contrastColor(background);
            var accentTextColor = contrastColor(accent);

            root.style.setProperty('--paper', background);
            root.style.setProperty('--ink', textColor);
            root.style.setProperty('--red', accent);
            root.style.setProperty('--red-ink', accentTextColor);
            root.style.setProperty('--line', textColor);

            root.style.setProperty(
                '--grid-color',
                textColor === '#ffffff'
                    ? 'rgba(255,255,255,0.18)'
                    : 'rgba(23,23,23,0.16)'
            );

            root.dataset.brodyColors = background + '|' + accent;
        }


        // ==========================================
        // GESAMTES ERSCHEINUNGSBILD NEU MISCHEN
        // ==========================================

        function shuffleDesign() {

            randomizeColors();
            randomizeFont();
            randomizeBlock();

        }


        // ==========================================
        // BUTTON
        // ==========================================

        shuffleButton.addEventListener('click', shuffleDesign);


        // Beim Laden einmal zufällig starten

        shuffleDesign();

    }


    // ==========================================
    // INITIALISIERUNG
    // ==========================================

    if (document.readyState === 'loading') {

        document.addEventListener('DOMContentLoaded', initBrody);

    } else {

        initBrody();

    }

})();
