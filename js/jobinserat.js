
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

    function randomChoice(items, current) {

        const available = items.filter(item => item !== current);

        return available[
            Math.floor(Math.random() * available.length)
        ];
    }

    function shuffleJobad() {

        currentPalette = randomChoice(palettes, currentPalette);
        currentFont = randomChoice(fonts, currentFont);

        // Bisherige Farb- und Schriftklassen entfernen
        palettes.forEach(name => {
            jobad.classList.remove(`jobad--${name}`);
        });

        fonts.forEach(name => {
            jobad.classList.remove(`jobad--${name}`);
        });

        // Neue Kombination setzen
        jobad.classList.add(`jobad--${currentPalette}`);
        jobad.classList.add(`jobad--${currentFont}`);

    }

    // Erste Kombination beim Laden
    shuffleJobad();

    // Neue Kombination per Klick
    if (shuffleButton) {
        shuffleButton.addEventListener('click', shuffleJobad);
    }

});
