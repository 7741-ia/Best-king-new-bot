const { downloadContentFromMessage } = require('@whiskeysockets/baileys');

async function viewonceCommand(sock, chatId, message) {
    try {
        // Message cité
        const quoted = message.message?.extendedTextMessage?.contextInfo?.quotedMessage;

        const quotedImage = quoted?.imageMessage;
        const quotedVideo = quoted?.videoMessage;
        const quotedAudio = quoted?.audioMessage;

        // ===== IMAGE VIEW ONCE =====
        if (quotedImage && quotedImage.viewOnce) {
            const stream = await downloadContentFromMessage(quotedImage, 'image');
            let buffer = Buffer.from([]);
            for await (const chunk of stream) buffer = Buffer.concat([buffer, chunk]);

            await sock.sendMessage(
                chatId,
                { image: buffer, caption: quotedImage.caption || '' },
                { quoted: message }
            );
        }

        // ===== VIDEO VIEW ONCE =====
        else if (quotedVideo && quotedVideo.viewOnce) {
            const stream = await downloadContentFromMessage(quotedVideo, 'video');
            let buffer = Buffer.from([]);
            for await (const chunk of stream) buffer = Buffer.concat([buffer, chunk]);

            await sock.sendMessage(
                chatId,
                { video: buffer, caption: quotedVideo.caption || '' },
                { quoted: message }
            );
        }

        // ===== AUDIO VIEW ONCE =====
        else if (quotedAudio && quotedAudio.viewOnce) {
            const stream = await downloadContentFromMessage(quotedAudio, 'audio');
            let buffer = Buffer.from([]);
            for await (const chunk of stream) buffer = Buffer.concat([buffer, chunk]);

            await sock.sendMessage(
                chatId,
                {
                    audio: buffer,
                    mimetype: quotedAudio.mimetype || 'audio/ogg; codecs=opus',
                    ptt: quotedAudio.ptt || false
                },
                { quoted: message }
            );
        }

        // ===== AUCUN MEDIA VIEW ONCE =====
        else {
            await sock.sendMessage(
                chatId,
                { text: '❌ Réponds à une image, vidéo ou audio en vue unique.' },
                { quoted: message }
            );
        }

    } catch (err) {
        console.error(err);
        await sock.sendMessage(
            chatId,
            { text: '❌ Erreur lors du traitement du média.' },
            { quoted: message }
        );
    }
}

module.exports = viewonceCommand;
