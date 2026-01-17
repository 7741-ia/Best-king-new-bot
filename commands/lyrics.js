const fetch = require('node-fetch');

async function commandeParoles(sock, chatId, titreChanson, message) {
    if (!titreChanson) {
        await sock.sendMessage(chatId, { 
            text: '🔍 Veuillez entrer le nom de la chanson pour obtenir les paroles ! Utilisation : *paroles <nom de la chanson>*'
        }, { quoted: message });
        return;
    }

    try {
        // Utilisation de l'API lyricsapi.fly.dev pour récupérer les paroles
        const apiUrl = `https://lyricsapi.fly.dev/api/lyrics?q=${encodeURIComponent(titreChanson)}`;
        const res = await fetch(apiUrl);
        
        if (!res.ok) {
            const errText = await res.text();
            throw errText;
        }
        
        const data = await res.json();

        const paroles = data && data.result && data.result.lyrics ? data.result.lyrics : null;
        if (!paroles) {
            await sock.sendMessage(chatId, {
                text: `❌ Désolé, je n'ai trouvé aucune parole pour "${titreChanson}".`
            }, { quoted: message });
            return;
        }

        // Limite de caractères pour WhatsApp
        const maxChars = 4096;
        const output = paroles.length > maxChars ? paroles.slice(0, maxChars - 3) + '...' : paroles;

        await sock.sendMessage(chatId, { text: output }, { quoted: message });
    } catch (error) {
        console.error('Erreur dans la commande paroles :', error);
        await sock.sendMessage(chatId, { 
            text: `❌ Une erreur est survenue lors de la récupération des paroles pour "${titreChanson}".`
        }, { quoted: message });
    }
}

module.exports = { commandeParoles };
