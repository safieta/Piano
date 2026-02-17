const pianokeys = document.querySelectorAll(".piano-keys .key");
const volumeSlider = document.querySelector(".volume-slider input");
const keysCheckbox = document.querySelector(".keys-checkbox input");

// Volume par défaut
let volume = 0.3;

// Fréquences des notes (en Hz) - octave 4
const noteFrequencies = {
    'a': 261.63,  // Do (C4)
    'w': 277.18,  // Do# (C#4)
    's': 293.66,  // Ré (D4)
    'e': 311.13,  // Ré# (D#4)
    'd': 329.63,  // Mi (E4)
    'f': 349.23,  // Fa (F4)
    't': 369.99,  // Fa# (F#4)
    'g': 392.00,  // Sol (G4)
    'y': 415.30,  // Sol# (G#4)
    'h': 440.00,  // La (A4)
    'u': 466.16,  // La# (A#4)
    'j': 493.88,  // Si (B4)
    'k': 523.25,  // Do (C5)
    'o': 554.37,  // Do# (C#5)
    'l': 587.33,  // Ré (D5)
    'p': 622.25,  // Ré# (D#5)
    ';': 659.25   // Mi (E5)
};

// Créer le contexte audio
const audioContext = new (window.AudioContext || window.webkitAudioContext)();

const playTune = (key) => {
    const frequency = noteFrequencies[key];
    if (!frequency) return;

    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    oscillator.frequency.value = frequency;
    oscillator.type = 'triangle';

    gainNode.gain.setValueAtTime(volume, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);

    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.5);

    const clickedKey = document.querySelector(`[data-key="${key}"]`);
    if (clickedKey) {
        clickedKey.classList.add("active");
        setTimeout(() => {
            clickedKey.classList.remove("active");
        }, 150);
    }
};

pianokeys.forEach((key) => {
    key.addEventListener("click", () => playTune(key.dataset.key));
});

const pressedKey = (e) => {
    playTune(e.key);
};

document.addEventListener("keydown", pressedKey);

// Contrôle du volume
volumeSlider.addEventListener("input", (e) => {
    volume = e.target.value / 100;
});

// Afficher/masquer les touches
keysCheckbox.addEventListener("change", (e) => {
    pianokeys.forEach((key) => {
        key.classList.toggle("hide", !e.target.checked);
    });
});
