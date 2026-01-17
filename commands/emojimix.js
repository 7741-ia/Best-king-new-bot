const fetch = require('node-fetch');
const fs = require('fs');
const { exec } = require('child_process');
const path = require('path');

async function commandeEmojimix(sock, chatId, msg) {
    try {
        // Récupère le texte après la commande
        const text = msg.message?.conversation?.trim() || 
                     msg.message?.extendedTextMessage?.text?.trim() || '';
        
        const args = text.split(' ').slice(1);
        
        if (!args[0]) {
            await sock.sendMessage(chatId, { text: '🎴 Exemple : .emojimix 😎+🥰' });
            return;
        }

        if (!text.includes('+')) {
            await sock.sendMessage(chatId, { 
                text: '✳️ Sépare les emojis avec un signe *+*\n\n📌 Exemple :\n*.emojimix* 😎+🥰' 
            });
            return;
        }

        let [emoji1, emoji2] = args[0].split('+').map(e => e.trim());

        // Endpoint de Tenor pour Emoji Kitchen
        const url = `https://tenor.googleapis.com/v2/featured?key=AIzaSyAyimkuYQYF_FXVALexPuGQctUWRURdCYQ&contentfilter=high&media_filter=png_transparent&component=proactive&collection=emoji_kitchen_v5&q=${encodeURIComponent(emoji1)}_${encodeURIComponent(emoji2)}`;

        const response = await fetch(url);
        const data = await response.json();

        if (!data.results || data.results.length === 0) {
            await sock.sendMessage(chatId, { 
                text: '❌ Impossible de mixer ces emojis ! Essaie d’autres combinaisons.' 
            });
            return;
        }

        // Récupère l'URL de la première image
        const imageUrl = data.results[0].url;

        // Crée un dossier temporaire si nécessaire
        const tmpDir = path.join(process.cwd(), 'tmp');
        if (!fs.existsSync(tmpDir)) fs.mkdirSync(tmpDir, { recursive: true });

        // Fichiers temporaires
        const tempFile = path.join(tmpDir, `temp_${Date.now()}.png`).replace(/\\/g, '/');
        const outputFile = path.join(tmpDir, `sticker_${Date.now()}.webp`).replace(/\\/g, '/');

        // Télécharge l'image
        const imageResponse = await fetch(imageUrl);
        const buffer = await imageResponse.buffer();
        fs.writeFileSync(tempFile, buffer);

        // Convertit en WebP avec ffmpeg
        const ffmpegCommand = `ffmpeg -i "${tempFile}" -vf "scale=512:512:force_original_aspect_ratio=decrease,format=rgba,pad=512:512:(ow-iw)/2:(oh-ih)/2:color=#00000000" "${outputFile}"`;
        await new Promise((resolve, reject) => {
            exec(ffmpegCommand, (error) => {
                if (error) {
                    console.error('Erreur FFmpeg :', error);
                    reject(error);
                } else resolve();
            });
        });

        if (!fs.existsSync(outputFile)) throw new Error('Impossible de créer le sticker');

        // Lit le fichier WebP et envoie le sticker
        const stickerBuffer = fs.readFileSync(outputFile);
        await sock.sendMessage(chatId, { 
            sticker: stickerBuffer 
        }, { quoted: msg });

        // Supprime les fichiers temporaires
        try {
            fs.unlinkSync(tempFile);
            fs.unlinkSync(outputFile);
        } catch (err) {
            console.error('Erreur lors du nettoyage des fichiers temporaires :', err);
        }

    } catch (error) {
        console.error('Erreur dans la commande emojimix :', error);
        await sock.sendMessage(chatId, { 
            text: '❌ Impossible de mixer les emojis ! Assure-toi d’utiliser des emojis valides.\n\nExemple : .emojimix 😎+🥰' 
        });
    }
}

module.exports = commandeEmojimix;
