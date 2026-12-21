
(function () {

    function initBrody() {

        var root = document.querySelector('.brody');
        var block = document.querySelector('.brody__block');

        if (!root) return;


        // ==========================================
        // ZUFALLSAUSWAHL
        // ==========================================

        function pickDifferent(list, storageKey) {

            var last = null;

            try {
                last = localStorage.getItem(storageKey);
            } catch (e) {}

            var pool = list.filter(function (v) {
                return v !== last;
            });

            if (pool.length === 0) pool = list;

            var pick = pool[Math.floor(Math.random() * pool.length)];

            try {
                localStorage.setItem(storageKey, pick);
            } catch (e) {}

            return pick;
        }


        // ==========================================
        // SCHRIFTVARIANTEN
        // ==========================================

        var font = pickDifferent(
            ['1', '2', '3', '4', '5', '6'],
            'brodyFont'
        );

        if (font !== '1') {
            root.classList.add('brody--f' + font);
        }


        // ==========================================
        // ZETTELVARIANTEN
        // ==========================================

        if (block) {

            var variant = pickDifferent(
                ['a', 'b', 'c', 'd'],
                'brodyVariant'
            );

            if (variant !== 'a') {
                block.classList.add('brody__block--' + variant);
            }
        }


        // ==========================================
        // FARBSTEUERUNG
        // ==========================================

        var controls = document.querySelector('.brody__controls');

        if (!controls) return;

        var swatches = controls.querySelectorAll('[data-brody-random]');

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


        // Helligkeit einer Farbe berechnen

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


        // Passende Schriftfarbe auswählen

        function contrastColor(background) {

            var light = luminance(background);

            var blackContrast = (light + 0.05) / 0.05;
            var whiteContrast = 1.05 / (light + 0.05);

            return blackContrast >= whiteContrast
                ? '#171717'
                : '#ffffff';
        }


        // ==========================================
        // NEUE FARBKOMBINATION ERZEUGEN
        // ==========================================

        function randomizeColors() {

            var background;
            var accent;

            var attempts = 0;

            do {

                background = colors[
                    Math.floor(Math.random() * colors.length)
                ];

                accent = colors[
                    Math.floor(Math.random() * colors.length)
                ];

                attempts++;

            } while (
                (
                    background === accent ||
                    Math.abs(luminance(background) - luminance(accent)) < 0.30
                ) &&
                attempts < 100
            );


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


            // Aktiven Farbpunkt markieren

            swatches.forEach(function (button) {
                button.setAttribute('aria-pressed', 'false');
            });

            var activeIndex = Math.floor(Math.random() * swatches.length);

            if (swatches[activeIndex]) {
                swatches[activeIndex].setAttribute('aria-pressed', 'true');
            }


            // Kombination für den nächsten Besuch speichern

            try {
                localStorage.setItem(
                    'brodyColors',
                    background + '|' + accent
                );
            } catch (e) {}

        }


        // ==========================================
        // FARB-PUNKTE
        // ==========================================

        swatches.forEach(function (button) {

            button.addEventListener('click', function () {
                randomizeColors();
            });

        });


        // Beim Laden eine neue Farbwelt erzeugen

        randomizeColors();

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
