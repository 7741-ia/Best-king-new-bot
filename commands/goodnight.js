const fetch = require('node-fetch');

// Commande pour envoyer un message de bonne nuit avec image personnalisée
async function goodnightCommand(sock, chatId, message) {
    try {
        const shizokeys = 'shizo'; // Clé API pour Shizo
        const res = await fetch(`https://shizoapi.onrender.com/api/texts/lovenight?apikey=${shizokeys}`);
        
        if (!res.ok) throw await res.text();
        const json = await res.json();
        const goodnightText = json.result; // Message de bonne nuit

        // Identifier la personne mentionnée ou l'expéditeur
        let mentionId = message.message?.extendedTextMessage?.contextInfo?.mentionedJid?.[0];
        if (!mentionId) {
            mentionId = message.key.participant || message.key.remoteJid;
        }

        // Obtenir le nom affiché
        let displayName = mentionId.split('@')[0]; // Par défaut numéro
        try {
            const contact = await sock.getBusinessProfile(mentionId);
            if (contact && contact.name) displayName = contact.name;
        } catch {
            console.log('Impossible de récupérer le nom affiché, utilisation du numéro');
        }

        // Générer l'image personnalisée
        let imageUrl = `https://api.some-random-api.com/welcome/img/2/gaming1?type=goodnight&username=${encodeURIComponent(displayName)}&textcolor=white&background=night`;
        // Remplacer par ton API d'image si tu as mieux

        let imageBuffer;
        try {
            const response = await fetch(imageUrl);
            if (response.ok) {
                imageBuffer = await response.buffer();
            } else {
                throw new Error('Erreur génération image');
            }
        } catch {
            console.log('Impossible de générer l\'image, utilisation d\'une image par défaut');
            imageBuffer = await (await fetch('https://i.imgur.com/3Y3XgTk.png')).buffer(); // Image par défaut
        }

        // Construire le message final
        const finalMessage = `Bonne nuit, @${displayName} ! 🌙💤\n${goodnightText}`;

        // Envoyer l'image avec le texte
        await sock.sendMessage(chatId, {
            image: imageBuffer,
            caption: finalMessage,
            mentions: [mentionId]
        }, { quoted: message });

    } catch (error) {
        console.error('Erreur dans la commande bonne nuit :', error);
        await sock.sendMessage(chatId, { text: '❌ Impossible de récupérer le message de bonne nuit. Veuillez réessayer plus tard !' }, { quoted: message });
    }
}

module.exports = { goodnightCommand };
