
document.addEventListener('DOMContentLoaded', () => {

    const jobad = document.querySelector('.jobad');

    if (!jobad) return;

    const shuffleButton = jobad.querySelector('[data-jobad-shuffle]');

    const palettes = [
        'paper',
        'cobalt',
        'signal',
        'yellow',
        'orange',
        'mono'
    ];

    const fonts = [
        'f1',
        'f2',
        'f3',
        'f4',
        'f5',
        'f6'
    ];

    let currentPalette = '';
    let currentFont = '';

    const MIN_CONTRAST = 4.5;

    // Zufällige Auswahl ohne direkte Wiederholung
    function randomChoice(items, current) {

        const available = items.filter(item => item !== current);

        return available[
            Math.floor(Math.random() * available.length)
        ];
    }

    // CSS-Farbvariable in einen RGB-Wert umwandeln
    function getColor(variable) {

        const probe = document.createElement('span');

        probe.style.color = `var(${variable})`;

        jobad.appendChild(probe);

        const color = getComputedStyle(probe).color;

        probe.remove();

        const values = color.match(/\d+(\.\d+)?/g);

        if (!values || values.length < 3) return null;

        return values.slice(0, 3).map(Number);
    }

    // Relative Helligkeit nach WCAG berechnen
    function luminance(rgb) {

        const channels = rgb.map(value => {

            value /= 255;

            return value <= 0.04045
                ? value / 12.92
                : Math.pow((value + 0.055) / 1.055, 2.4);

        });

        return (
            0.2126 * channels[0] +
            0.7152 * channels[1] +
            0.0722 * channels[2]
        );
    }

    // Kontrastverhältnis zweier Farben
    function contrast(color1, color2) {

        if (!color1 || !color2) return 0;

        const light = Math.max(
            luminance(color1),
            luminance(color2)
        );

        const dark = Math.min(
            luminance(color1),
            luminance(color2)
        );

        return (light + 0.05) / (dark + 0.05);
    }

    // Prüfen, ob eine Palette ausreichend Kontrast bietet
    function paletteIsReadable() {

        const paper = getColor('--paper');
        const ink = getColor('--ink');
        const accent = getColor('--accent');
        const accentInk = getColor('--accent-ink');

        return (
            contrast(ink, paper) >= MIN_CONTRAST &&
            contrast(accent, paper) >= MIN_CONTRAST &&
            contrast(accentInk, accent) >= MIN_CONTRAST
        );
    }

    // Neue lesbare Palette finden
    function choosePalette() {

        const available = palettes
            .filter(name => name !== currentPalette)
            .sort(() => Math.random() - 0.5);

        for (const name of available) {

            palettes.forEach(palette => {
                jobad.classList.remove(`jobad--${palette}`);
            });

            jobad.classList.add(`jobad--${name}`);

            if (paletteIsReadable()) {
                currentPalette = name;
                return;
            }
        }

        // Falls keine neue Palette passt:
        // bisherige Palette wiederherstellen
        palettes.forEach(name => {
            jobad.classList.remove(`jobad--${name}`);
        });

        if (currentPalette) {
            jobad.classList.add(`jobad--${currentPalette}`);
        }
    }

    // Alles neu mischen
    function shuffleJobad() {

        choosePalette();

        currentFont = randomChoice(fonts, currentFont);

        fonts.forEach(name => {
            jobad.classList.remove(`jobad--${name}`);
        });

        jobad.classList.add(`jobad--${currentFont}`);
    }

    // Erste Kombination beim Laden
    shuffleJobad();

    // Neue Kombination per Klick
    if (shuffleButton) {
        shuffleButton.addEventListener('click', shuffleJobad);
    }


});
