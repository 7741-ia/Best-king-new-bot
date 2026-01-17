// Compliments classés par genre
const compliments = {
    m: [
    "Tu es INCROYABLEMENT courageux ! 💪",
    "Ton intelligence est IMPRESSIONNANTE ! 🧠",
    "Tu es un VRAI LEADER ! 👑",
    "Tu inspires les autres autour de toi ! ✨",
    "Ton sens de l'humour est GÉNIAL ! 😄",
    "Ta gentillesse rend le monde meilleur 🌟",
    "Tu es un AMI FIDÈLE ! 🤝",
    "Ta créativité est SANS LIMITES ! 🎨",
    "Ta confiance est ADMIRABLE ! 💎",
    "Tu as un CHARISME naturel qui attire les gens ! 🌟",
    "Tu es une FORCE de la nature ! 🌪️",
    "Ton énergie positive est INSPIRANTE ! ⚡",
    "Tu es courageux face à tous les défis ! 🛡️",
    "Ton intelligence brille comme un DIAMANT ! 💎",
    "Tu as un TALENT UNIQUE pour résoudre les problèmes ! 🧩",
    "Tu es un EXEMPLE pour ceux qui t’entourent ! 🏆",
    "Ta détermination est INCASSABLE ! 🔥",
    "Tu es un HÉROS dans la vie de ceux qui te connaissent ! 🦸‍♂️",
    "Ton sourire peut illuminer la journée de quelqu’un ! 🌞",
    "Tu es un VRAI CHAMPION ! 🏅",
    "Tu es admirable pour ta patience et ton calme ! 🌿",
    "Ta vision et ton audace sont ÉPOUSTOUFLANTES ! 🌠",
    "Tu es un MAESTRO de ce que tu entreprends ! 🎼",
    "Ta passion et ton enthousiasme sont CONTAGIEUX ! 💥",
    "Tu as le COEUR d’un guerrier et l’âme d’un sage ! 🗡️🕊️",
    "Tu es un véritable INSPIRATEUR pour tous ! 💡",
    "Ton courage dépasse toutes les attentes ! 🦁",
    "Tu es un VRAI MAGNÉT pour les bonnes choses ! 🧲",
    "Tu as un CHARME qui rend tout le monde heureux autour de toi ! 😎",
    "Ta détermination te rend INVINCIBLE ! 🛡️",
    "Tu es exceptionnel et UNIQUE en ton genre ! 🌟"
],

 f: [
    "Tu es INCROYABLEMENT courageuse ! 💪",
    "Ton intelligence est IMPRESSIONNANTE ! 🧠",
    "Tu es une VRAIE LEADER ! 👑",
    "Tu inspires les autres autour de toi ! ✨",
    "Ton sens de l'humour est GÉNIAL ! 😄",
    "Ta gentillesse rend le monde meilleur 🌟",
    "Tu es une AMIE FIDÈLE ! 🤝",
    "Ta créativité est SANS LIMITES ! 🎨",
    "Ta confiance est ADMIRABLE ! 💎",
    "Tu as un CHARISME naturel qui attire les gens ! 🌟",
    "Tu es une FORCE de la nature ! 🌪️",
    "Ton énergie positive est INSPIRANTE ! ⚡",
    "Tu es courageuse face à tous les défis ! 🛡️",
    "Ton intelligence brille comme un DIAMANT ! 💎",
    "Tu as un TALENT UNIQUE pour résoudre les problèmes ! 🧩",
    "Tu es un EXEMPLE pour ceux qui t’entourent ! 🏆",
    "Ta détermination est INCASSABLE ! 🔥",
    "Tu es une HÉROÏNE dans la vie de ceux qui te connaissent ! 🦸‍♀️",
    "Ton sourire peut illuminer la journée de quelqu’un ! 🌞",
    "Tu es une VRAIE CHAMPIONNE ! 🏅",
    "Tu es admirable pour ta patience et ton calme ! 🌿",
    "Ta vision et ton audace sont ÉPOUSTOUFLANTES ! 🌠",
    "Tu es une MAESTRA de ce que tu entreprends ! 🎼",
    "Ta passion et ton enthousiasme sont CONTAGIEUX ! 💥",
    "Tu as le COEUR d’une guerrière et l’âme d’une sage ! 🗡️🕊️",
    "Tu es une véritable INSPIRATION pour tous ! 💡",
    "Ton courage dépasse toutes les attentes ! 🦁",
    "Tu es un VRAI MAGNÉT pour les bonnes choses ! 🧲",
    "Tu as un CHARME qui rend tout le monde heureux autour de toi ! 😎",
    "Ta détermination te rend INVINCIBLE ! 🛡️",
    "Tu es exceptionnelle et UNIQUE en ton genre ! 🌟"
]
,
   mixte: [
    "Tu es INCROYABLE tel(le) que tu es ! 🌟",
    "Tu illumines la pièce ! ✨",
    "Tu as un CŒUR en OR ! 💛",
    "Ta positivité est CONTAGIEUSE ! ⚡",
    "Tu fais une DIFFÉRENCE dans le monde ! 🌍",
    "Ton rire est CONTAGIEUX ! 😄",
    "Tu rends le monde meilleur juste en étant là ! 🌈",
    "Tu as un TALENT EXCEPTIONNEL pour résoudre les problèmes ! 🧩",
    "Ton attitude rend tout plus agréable ! 🌸",
    "Tu es une VRAIE INSPIRATION pour ceux qui t’entourent ! 💡",
    "Ton courage est ÉPOUSTOUFLANT ! 🦁",
    "Tu es MAGNÉTIQUE et attire les bonnes énergies ! 🧲",
    "Ta créativité est SANS LIMITES ! 🎨",
    "Tu as un CHARISME qui impressionne tout le monde ! ✨",
    "Tu es une FORCE positive dans la vie des autres ! 🌟",
    "Ton énergie illumine ceux qui sont autour de toi ! ⚡",
    "Tu es UNIQUE et EXTRAORDINAIRE ! 💎",
    "Ta générosité est INSPIRANTE ! 🤝",
    "Tu as le don de rendre chaque moment spécial ! ✨",
    "Tu es ÉTONNANT(E) et apprécié(e) par tous ! 💖",
    
    // Compliments drôles
    "Si les compliments étaient des pizzas, tu serais une XXL 4 fromages 🍕😎",
    "Ton style est tellement cool que même les licornes sont jalouses 🦄😂",
    "Tu es la raison pour laquelle les gens sourient même avant le café ☕😄",
    "Ton rire est plus contagieux qu’une vidéo de chat marrant 🐱😂",
    "Si les étoiles pouvaient parler, elles diraient toutes à quel point tu brilles ✨😜",
    "Tu es si génial(e) que même ton reflet te félicite dans le miroir 🪞😎",
    "Tu as plus de charme qu’un chien qui sait faire le moonwalk 🐶💃",
    "Si la gentillesse était un super-pouvoir, tu serais le boss final 🦸‍♂️🦸‍♀️",
    "Ton énergie positive pourrait alimenter toute une ville ⚡😆",
    "Tu es tellement unique que même Google ne trouve pas ton égal 🔎😂"
]

};

async function complimentCommand(sock, chatId, message) {
    try {
        if (!message || !chatId) return;

        let userToCompliment;

        // Vérifie si un utilisateur est mentionné
        if (message.message?.extendedTextMessage?.contextInfo?.mentionedJid?.length > 0) {
            userToCompliment = message.message.extendedTextMessage.contextInfo.mentionedJid[0];
        }
        // Vérifie si on répond à un message
        else if (message.message?.extendedTextMessage?.contextInfo?.participant) {
            userToCompliment = message.message.extendedTextMessage.contextInfo.participant;
        }

        if (!userToCompliment) {
            await sock.sendMessage(chatId, { 
                text: "Veuillez mentionner quelqu'un ou répondre à son message pour le complimenter !"
            });
            return;
        }

        // Détecter le genre dans la commande
        const text = message.message?.conversation?.trim().toLowerCase() || '';
        let genre = 'mixte'; // par défaut

        if (text.startsWith('.compliment ')) {
            const arg = text.split(' ')[1];
            if (arg === 'f' || arg === 'm') genre = arg;
        }

        // Choisir un compliment aléatoire selon le genre
        const selectedCompliments = compliments[genre];
        const compliment = selectedCompliments[Math.floor(Math.random() * selectedCompliments.length)];

        // Petit délai pour éviter le rate limit
        await new Promise(resolve => setTimeout(resolve, 1000));

        // Envoyer le compliment
        await sock.sendMessage(chatId, { 
            text: `Hey @${userToCompliment.split('@')[0]}, ${compliment}`,
            mentions: [userToCompliment]
        });

    } catch (error) {
        console.error('Erreur dans la commande compliment :', error);
        try {
            await sock.sendMessage(chatId, { 
                text: "Une erreur est survenue lors de l'envoi du compliment."
            });
        } catch {}
    }
}

module.exports = { complimentCommand };
