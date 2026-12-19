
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
        // FARBWELTEN
        // ==========================================

        var controls = document.querySelector('.brody__controls');

        if (!controls) return;

        var swatches = controls.querySelectorAll('[data-brody-theme]');
        var randomButton = controls.querySelector('.brody__random');

        var themes = [
            'yellow',
            'cobalt',
            'signal',
            'acid',
            'orange',
            'mono'
        ];

        var storageKey = 'brodyTheme';


        // Farbwelt aktivieren

        function setTheme(theme, save) {

            if (themes.indexOf(theme) === -1) return;

            // Alte Farbklasse entfernen

            themes.forEach(function (item) {
                root.classList.remove('brody--theme-' + item);
            });

            // Neue Farbklasse setzen

            root.classList.add('brody--theme-' + theme);

            // Aktiven Button kennzeichnen

            swatches.forEach(function (button) {

                var active = button.getAttribute('data-brody-theme') === theme;

                button.setAttribute('aria-pressed', active ? 'true' : 'false');

            });

            // Auswahl speichern

            if (save) {

                try {
                    localStorage.setItem(storageKey, theme);
                } catch (e) {}

            }
        }


        // ==========================================
        // GESPEICHERTE FARBWELT LADEN
        // ==========================================

        var savedTheme = null;

        try {
            savedTheme = localStorage.getItem(storageKey);
        } catch (e) {}

        if (themes.indexOf(savedTheme) !== -1) {

            // Frühere manuelle Auswahl wiederherstellen
            setTheme(savedTheme, false);

        } else {

            // Beim ersten Besuch zufällige Farbwelt
            var randomTheme = themes[
                Math.floor(Math.random() * themes.length)
            ];

            setTheme(randomTheme, false);

        }


        // ==========================================
        // FARB BUTTONS
        // ==========================================

        swatches.forEach(function (button) {

            button.addEventListener('click', function () {

                var theme = button.getAttribute('data-brody-theme');

                setTheme(theme, true);

            });

        });


        // ==========================================
        // ZUFALLSBUTTON
        // ==========================================

        if (randomButton) {

            randomButton.addEventListener('click', function () {

                var currentTheme = null;

                themes.forEach(function (theme) {

                    if (root.classList.contains('brody--theme-' + theme)) {
                        currentTheme = theme;
                    }

                });

                var pool = themes.filter(function (theme) {
                    return theme !== currentTheme;
                });

                var nextTheme = pool[
                    Math.floor(Math.random() * pool.length)
                ];

                setTheme(nextTheme, true);

            });

        }

    }


    // Sicherstellen, dass das HTML bereits geladen ist

    if (document.readyState === 'loading') {

        document.addEventListener('DOMContentLoaded', initBrody);

    } else {

        initBrody();
        
    }

})();
