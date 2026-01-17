const fs = require('fs');
const fetch = require('node-fetch');

const words = ['javascript', 'bot', 'pendu', 'whatsapp', 'nodejs'];
let hangmanGames = {};

// Images du pendu pour chaque erreur (0 à 6)
const hangmanImages = [
    'https://i.imgur.com/0.png', // 0 erreurs
    'https://i.imgur.com/1.png', // 1 erreur
    'https://i.imgur.com/2.png', // 2 erreurs
    'https://i.imgur.com/3.png', // 3 erreurs
    'https://i.imgur.com/4.png', // 4 erreurs
    'https://i.imgur.com/5.png', // 5 erreurs
    'https://i.imgur.com/6.png', // 6 erreurs → pendu complet
];

// Démarrer une nouvelle partie
function startHangman(sock, chatId) {
    const word = words[Math.floor(Math.random() * words.length)];
    const maskedWord = '_ '.repeat(word.length).trim();

    hangmanGames[chatId] = {
        word,
        maskedWord: maskedWord.split(' '),
        guessedLetters: [],
        wrongGuesses: 0,
        maxWrongGuesses: 6,
    };

    sock.sendMessage(chatId, {
        text: `🎮 Nouvelle partie de pendu ! Le mot est : ${maskedWord}\nDevinez une lettre avec .lettre <lettre>`,
        image: { url: hangmanImages[0] }
    });
}

// Deviner une lettre
async function guessLetter(sock, chatId, letter) {
    if (!hangmanGames[chatId]) {
        sock.sendMessage(chatId, { text: '❌ Aucune partie en cours. Démarrez une nouvelle partie avec .pendu' });
        return;
    }

    const game = hangmanGames[chatId];
    const { word, guessedLetters, maskedWord, maxWrongGuesses } = game;

    if (guessedLetters.includes(letter)) {
        sock.sendMessage(chatId, { text: `Vous avez déjà deviné "${letter}". Essayez une autre lettre.` });
        return;
    }

    guessedLetters.push(letter);

    if (word.includes(letter)) {
        // Lettre correcte
        for (let i = 0; i < word.length; i++) {
            if (word[i] === letter) maskedWord[i] = letter;
        }

        if (!maskedWord.includes('_')) {
            await sock.sendMessage(chatId, {
                text: `🎉 Félicitations ! Vous avez trouvé le mot : ${word}`,
                image: { url: hangmanImages[game.wrongGuesses] }
            });
            delete hangmanGames[chatId];
        } else {
            await sock.sendMessage(chatId, {
                text: `✅ Bien joué ! ${maskedWord.join(' ')}\nErreurs : ${game.wrongGuesses}/${maxWrongGuesses}`,
                image: { url: hangmanImages[game.wrongGuesses] }
            });
        }
    } else {
        // Lettre incorrecte
        game.wrongGuesses += 1;

        if (game.wrongGuesses >= maxWrongGuesses) {
            await sock.sendMessage(chatId, {
                text: `💀 Partie terminée ! Le mot était : ${word}`,
                image: { url: hangmanImages[game.wrongGuesses] }
            });
            delete hangmanGames[chatId];
        } else {
            await sock.sendMessage(chatId, {
                text: `❌ Mauvaise lettre ! ${maskedWord.join(' ')}\nErreurs : ${game.wrongGuesses}/${maxWrongGuesses}`,
                image: { url: hangmanImages[game.wrongGuesses] }
            });
        }
    }
}

module.exports = { startHangman, guessLetter };
