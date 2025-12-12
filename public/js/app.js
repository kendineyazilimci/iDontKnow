const lyricsWithDuration = [
    { text: "I am not a baby anymore", duration: 3620 },
    { text: "I am not as innocent as before", duration: 3730 },
    { text: "I see it in the mirror, in my room", duration: 3680 },
    { text: "And I can feel it stronger, in my soul", duration: 3720 },
    { text: "But I'm not so ready, for this world", duration: 3710 },
    { text: "Now I see things I didn't see before", duration: 3680 },
    { text: "I need an explanation, tell me more", duration: 3900 },

    { text: "Why I'm in love now?", duration: 2300 },
    { text: "I don't know", duration: 1200 },

    { text: "How can I live forever?", duration: 2500 },
    { text: "I don't know", duration: 1200 },

    { text: "Where can I find Heaven?", duration: 2490 },
    { text: "I don't know", duration: 1200 },

    { text: "What is going to happen?", duration: 2710 },
    { text: "I don't know", duration: 1200 },

    { text: "Why I'm in love now?", duration: 2390 },
    { text: "I don't know", duration: 3560 },

    { text: "I don't know", duration: 3660 },

    { text: "(I don't know)", duration: 3730 },

    { text: "I don't know", duration: 1400 },

    { text: "Why I'm in love now?", duration: 2390 },

    { text: "I don't know", duration: 12360 },

    { text: "Why I'm in love now?", duration: 2620 },
    { text: "I don't know", duration: 2000 },
];

const typingSpeed = 80;

let currentLineIndex = 0;
const lyricsElement = document.querySelector('h2');

function typeWriter(text, callback) {
    let charIndex = 0;
    lyricsElement.textContent = '';

    function typeNextChar() {
        if (charIndex < text.length) {
            lyricsElement.textContent += text.charAt(charIndex);
            charIndex++;
            setTimeout(typeNextChar, typingSpeed);
        } else {
            if (callback) callback();
        }
    }

    typeNextChar();
}

function playLyrics() {
    if (currentLineIndex < lyricsWithDuration.length) {
        const currentLine = lyricsWithDuration[currentLineIndex];
        const startTime = Date.now();

        typeWriter(currentLine.text, () => {
            const endTime = Date.now();
            const elapsedTime = endTime - startTime;
            const remainingTime = currentLine.duration - elapsedTime;

            console.log(`Satır: "${currentLine.text}" | Hedef: ${currentLine.duration}ms | Geçen: ${elapsedTime}ms | Beklenecek: ${remainingTime}ms`);

            setTimeout(() => {
                currentLineIndex++;
                playLyrics();
            }, remainingTime > 0 ? remainingTime : 0);
        });
    } else {
        currentLineIndex = 0;
        setTimeout(playLyrics, 2000);
    }
}

if (lyricsElement) {
    playLyrics();
}
