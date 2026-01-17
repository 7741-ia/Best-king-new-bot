const insultes = [
    "Tu es comme un nuage. Quand tu disparais, c'est une belle journée !",
    "Tu apportes tellement de joie à tout le monde quand tu quittes la pièce !",
    "Je serais d'accord avec toi, mais alors nous aurions tous les deux tort.",
    "Tu n'es pas stupide ; tu as juste de la malchance en pensant.",
    "Tes secrets sont toujours en sécurité avec moi. Je ne les écoute même pas.",
    "Tu es la preuve que même l'évolution prend parfois une pause.",
    "Tu as quelque chose sur le menton... non, le troisième en bas.",
    "Tu es comme une mise à jour logicielle. Chaque fois que je te vois, je me dis : 'Ai-je vraiment besoin de ça maintenant ?'",
    "Tu apportes du bonheur à tout le monde... enfin, quand tu t'en vas.",
    "Tu es comme une pièce de monnaie : deux faces et pas très utile.",
    "Tu as quelque chose en tête... oh attends, peu importe.",
    "Tu es la raison pour laquelle on met des instructions sur les bouteilles de shampooing.",
    "Tu es comme un nuage. Toujours flottant sans vrai but.",
    "Tes blagues sont comme du lait périmé : acides et difficiles à digérer.",
    "Tu es comme une bougie dans le vent... inutile quand les choses deviennent difficiles.",
    "Tu as une qualité unique : ta capacité à agacer tout le monde à égalité.",
    "Tu es comme un signal Wi-Fi : toujours faible quand on a le plus besoin de toi.",
    "Tu es la preuve que tout le monde n'a pas besoin d'un filtre pour être désagréable.",
    "Ton énergie est comme un trou noir : elle aspire toute la vie de la pièce.",
    "Tu as le visage parfait pour la radio.",
    "Tu es comme un embouteillage : personne ne te veut, mais te voilà quand même.",
    "Tu es comme un crayon cassé : inutile.",
    "Tes idées sont tellement originales que je suis sûr de les avoir déjà entendues.",
    "Tu es la preuve vivante que même les erreurs peuvent être productives.",
    "Tu n'es pas paresseux ; tu es juste très motivé à ne rien faire.",
    "Ton cerveau fonctionne sous Windows 95 : lent et obsolète.",
    "Tu es comme un ralentisseur : personne ne t'aime, mais tout le monde doit faire avec.",
    "Tu es comme un nuage de moustiques : juste irritant.",
    "Tu rapproches les gens... pour parler de combien tu es agaçant.",
    "Tu es comme un GPS sans carte : toujours perdu.",
    "Ta logique est comme un mur percé : pleine de trous.",
    "Tu es la preuve que les alarmes incendie peuvent avoir tort.",
    "Tu es comme une page web pleine de pubs : personne ne te lit jusqu’au bout.",
    "Ton humour est comme un film en noir et blanc : dépassé et ennuyeux.",
    "Tu es comme un chargeur cassé : inutile quand on a besoin de toi.",
    "Tu es comme un ballon dégonflé : aucune pression mais tout le monde s’en fout.",
    "Ton style est comme un pantalon trop large : embarrassant et inutile.",
    "Tu es comme un bug dans un jeu vidéo : frustrant et inexplicable.",
    "Tes conseils sont comme de l’eau salée : totalement inutiles.",
    "Tu es comme un livre vide : beaucoup de pages, rien dedans.",
    "Tu es comme un gâteau sans sucre : fade et décevant.",
    "Ton charisme est comme une ampoule grillée : ça ne brille pas.",
    "Tu es comme un dimanche pluvieux : personne ne t’attend.",
    "Tu es comme un chewing-gum sous la chaussure : collant et dégoûtant.",
    "Ton opinion est comme un miroir sale : on préfère l’éviter.",
    "Tu es comme un réveil qui ne sonne jamais : inutile et oublié.",
    "Tu es comme une application qui plante : irritant et inutile.",
    "Tes arguments sont comme des chaussettes trouées : faibles et percés.",
    "Tu es comme un dessert raté : ça aurait pu être bien, mais non.",
    "Tu es comme un puzzle manquant des pièces : incomplet et frustrant.",
    "Tu es comme un film sans fin : long et ennuyeux.",
    "Tes idées sont comme du popcorn brûlé : tout le monde les rejette.",
    "Tu es comme un parapluie percé : inutile quand on a besoin de toi.",
    "Ton enthousiasme est comme une batterie vide : aucune énergie.",
    "Tu es comme un texte en majuscules : agressif et pénible.",
    "Tu es comme un stylo sans encre : inutile quand on a besoin de toi.",
    "Tu es comme un avion sans ailes : tu ne vas nulle part.",
    "Tu es comme un film doublé mal : tout le monde ignore tes paroles.",
    "Tu es comme un café froid : décevant et sans impact.",
    "Ton intelligence est comme une calculatrice cassée : incapable de faire son travail.",
    "Tu es comme un selfie flou : personne ne veut te regarder.",
    "Tu es comme un ballon de baudruche qui fuit : triste et pathétique.",
    "Tu es comme un film d’horreur sans suspense : inutile et ennuyeux."
];


async function commandeInsulte(sock, chatId, message) {
    try {
        if (!message || !chatId) {
            console.log('Message ou chatId invalide :', { message, chatId });
            return;
        }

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
                text: 'Veuillez mentionner quelqu’un ou répondre à son message pour l’insulter !'
            });
            return;
        }

        const insulte = insultes[Math.floor(Math.random() * insultes.length)];

        // Ajoute un délai pour éviter le rate limit
        await new Promise(resolve => setTimeout(resolve, 1000));

        await sock.sendMessage(chatId, { 
            text: `Hé @${utilisateurCible.split('@')[0]}, ${insulte}`,
            mentions: [utilisateurCible]
        });
    } catch (error) {
        console.error('Erreur dans la commande insulte :', error);
        if (error.data === 429) {
            await new Promise(resolve => setTimeout(resolve, 2000));
            try {
                await sock.sendMessage(chatId, { 
                    text: 'Veuillez réessayer dans quelques secondes.'
                });
            } catch (retryError) {
                console.error('Erreur lors de l’envoi du message de réessai :', retryError);
            }
        } else {
            try {
                await sock.sendMessage(chatId, { 
                    text: 'Une erreur est survenue lors de l’envoi de l’insulte.'
                });
            } catch (sendError) {
                console.error('Erreur lors de l’envoi du message d’erreur :', sendError);
            }
        }
    }
}

module.exports = { commandeInsulte };
