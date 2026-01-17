const axios = require('axios');
const { channelInfo } = require('../lib/messageConfig');

async function commandePersonnalite(sock, chatId, message) {
    let utilisateurCible;
    
    // Vérifie si un utilisateur est mentionné
    if (message.message?.extendedTextMessage?.contextInfo?.mentionedJid?.length > 0) {
        utilisateurCible = message.message.extendedTextMessage.contextInfo.mentionedJid[0];
    }
    // Vérifie si c'est une réponse à un message
    else if (message.message?.extendedTextMessage?.contextInfo?.participant) {
        utilisateurCible = message.message.extendedTextMessage.contextInfo.participant;
    }
    
    if (!utilisateurCible) {
        await sock.sendMessage(chatId, { 
            text: 'Veuillez mentionner quelqu’un ou répondre à son message pour analyser sa personnalité !'
        });
        return;
    }

    try {
        // Récupère la photo de profil de l'utilisateur
        let profilePic;
        try {
            profilePic = await sock.profilePictureUrl(utilisateurCible, 'image');
        } catch {
            profilePic = 'https://i.imgur.com/2wzGhpF.jpeg'; // Image par défaut si pas de profil
        }

        const traits = [
            "Intelligent", "Créatif", "Déterminé", "Ambitieux", "Attentionné",
            "Charismatique", "Confiant", "Empathique", "Énergique", "Amical",
            "Généreux", "Honnête", "Humoristique", "Imaginatif", "Indépendant",
            "Intuitif", "Gentil", "Logique", "Loyal", "Optimiste",
            "Passionné", "Patient", "Persévérant", "Fiable", "Ingénieux",
            "Sincère", "Réfléchi", "Compréhensif", "Polyvalent", "Sage"
        ];

        // Sélectionne 3 à 5 traits aléatoires
        const numTraits = Math.floor(Math.random() * 3) + 3; // 3 à 5
        const selectedTraits = [];
        while (selectedTraits.length < numTraits) {
            const randomTrait = traits[Math.floor(Math.random() * traits.length)];
            if (!selectedTraits.includes(randomTrait)) selectedTraits.push(randomTrait);
        }

        // Génère des pourcentages aléatoires pour chaque trait
        const traitPercentages = selectedTraits.map(trait => {
            const percentage = Math.floor(Math.random() * 41) + 60; // 60% à 100%
            return `${trait} : ${percentage}%`;
        });

        // Message d'analyse de personnalité
        const analysis = `🔮 *Analyse de personnalité* 🔮\n\n` +
            `👤 *Utilisateur:* ${utilisateurCible.split('@')[0]}\n\n` +
            `✨ *Traits principaux:*\n${traitPercentages.join('\n')}\n\n` +
            `🎯 *Note générale:* ${Math.floor(Math.random() * 21) + 80}%\n\n` +
            `⚠️ Note : Ceci est une analyse amusante et ne doit pas être prise au sérieux !`;

        // Envoie le message avec la photo de profil
        await sock.sendMessage(chatId, {
            image: { url: profilePic },
            caption: analysis,
            mentions: [utilisateurCible],
            ...channelInfo
        });

    } catch (error) {
        console.error('Erreur dans la commande personnalité :', error);
        await sock.sendMessage(chatId, { 
            text: 'Impossible d’analyser la personnalité ! Réessayez plus tard.'
        });
    }
}

module.exports = commandePersonnalite;
