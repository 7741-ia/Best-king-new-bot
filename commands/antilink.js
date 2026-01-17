const { bots } = require('../lib/antilink');
const { setAntilink, getAntilink, removeAntilink } = require('../lib/index');
const isAdmin = require('../lib/isAdmin');

/**
 * Gère les commandes Antilink dans le groupe
 */
async function handleAntilinkCommand(sock, chatId, userMessage, senderId, isSenderAdmin, message) {
    try {
        // Vérifie si l'utilisateur est admin
        if (!isSenderAdmin) {
            await sock.sendMessage(chatId, { text: '```⚠️ Commande réservée aux admins du groupe !```' }, { quoted: message });
            return;
        }

        const prefix = '.';
        const args = userMessage.slice(9).toLowerCase().trim().split(' ');
        const action = args[0];

        // Si aucune action n'est fournie
        if (!action) {
            const usage = `\`\`\`CONFIGURATION ANTILINK\n\n${prefix}antilink on\n${prefix}antilink set delete | kick | warn\n${prefix}antilink off\n\`\`\``;
            await sock.sendMessage(chatId, { text: usage }, { quoted: message });
            return;
        }

        switch (action) {
            case 'on':
                const existingConfig = await getAntilink(chatId, 'on');
                if (existingConfig?.enabled) {
                    await sock.sendMessage(chatId, { text: '*_Antilink est déjà activé_*' }, { quoted: message });
                    return;
                }
                const result = await setAntilink(chatId, 'on', 'delete');
                await sock.sendMessage(chatId, { 
                    text: result ? '*_Antilink a été activé_*' : '*_Échec de l’activation de l’Antilink_*' 
                },{ quoted: message });
                break;

            case 'off':
                await removeAntilink(chatId, 'on');
                await sock.sendMessage(chatId, { text: '*_Antilink a été désactivé_*' }, { quoted: message });
                break;

            case 'set':
                if (args.length < 2) {
                    await sock.sendMessage(chatId, { 
                        text: `*_Veuillez spécifier une action : ${prefix}antilink set delete | kick | warn_*` 
                    }, { quoted: message });
                    return;
                }
                const setAction = args[1];
                if (!['delete', 'kick', 'warn'].includes(setAction)) {
                    await sock.sendMessage(chatId, { 
                        text: '*_Action invalide. Choisissez delete, kick ou warn._*' 
                    }, { quoted: message });
                    return;
                }
                const setResult = await setAntilink(chatId, 'on', setAction);
                await sock.sendMessage(chatId, { 
                    text: setResult ? `*_Action Antilink définie sur ${setAction}_*` : '*_Échec de la configuration de l’Antilink_*' 
                }, { quoted: message });
                break;

            case 'get':
                const status = await getAntilink(chatId, 'on');
                const actionConfig = await getAntilink(chatId, 'on');
                await sock.sendMessage(chatId, { 
                    text: `*_Configuration Antilink:_*\nStatut : ${status ? 'ACTIVÉ' : 'DÉSACTIVÉ'}\nAction : ${actionConfig ? actionConfig.action : 'Non défini'}` 
                }, { quoted: message });
                break;

            default:
                await sock.sendMessage(chatId, { text: `*_Utilisez ${prefix}antilink pour voir la configuration._*` });
        }
    } catch (error) {
        console.error('Erreur dans la commande antilink :', error);
        await sock.sendMessage(chatId, { text: '*_Erreur lors du traitement de la commande Antilink_*' });
    }
}

/**
 * Détecte les liens dans les messages et applique la configuration Antilink
 */
async function handleLinkDetection(sock, chatId, message, userMessage, senderId) {
    const antilinkSetting = getAntilinkSetting(chatId); // récupère la configuration
    if (antilinkSetting === 'off') return;

    console.log(`Configuration Antilink pour ${chatId} : ${antilinkSetting}`);
    console.log(`Vérification du message pour liens : ${userMessage}`);
    
    // Affiche l'objet complet du message pour diagnostic
    console.log("Objet complet du message : ", JSON.stringify(message, null, 2));

    let shouldDelete = false;

    // Regex pour différents types de liens
    const linkPatterns = {
        whatsappGroup: /chat\.whatsapp\.com\/[A-Za-z0-9]{20,}/i,
        whatsappChannel: /wa\.me\/channel\/[A-Za-z0-9]{20,}/i,
        telegram: /t\.me\/[A-Za-z0-9_]+/i,
        allLinks: /https?:\/\/\S+|www\.\S+|(?:[a-z0-9-]+\.)+[a-z]{2,}(?:\/\S*)?/i,
    };

    // Détection de lien WhatsApp groupe
    if (antilinkSetting === 'whatsappGroup') {
        console.log('Protection liens WhatsApp groupe activée.');
        if (linkPatterns.whatsappGroup.test(userMessage)) {
            console.log('Lien WhatsApp groupe détecté !');
            shouldDelete = true;
        }
    } else if (antilinkSetting === 'whatsappChannel' && linkPatterns.whatsappChannel.test(userMessage)) {
        shouldDelete = true;
    } else if (antilinkSetting === 'telegram' && linkPatterns.telegram.test(userMessage)) {
        shouldDelete = true;
    } else if (antilinkSetting === 'allLinks' && linkPatterns.allLinks.test(userMessage)) {
        shouldDelete = true;
    }

    if (shouldDelete) {
        const quotedMessageId = message.key.id; 
        const quotedParticipant = message.key.participant || senderId; 

        console.log(`Suppression du message avec id: ${quotedMessageId} de ${quotedParticipant}`);

        try {
            await sock.sendMessage(chatId, {
                delete: { remoteJid: chatId, fromMe: false, id: quotedMessageId, participant: quotedParticipant },
            });
            console.log(`Message avec ID ${quotedMessageId} supprimé avec succès.`);
        } catch (error) {
            console.error('Échec de la suppression du message :', error);
        }

        const mentionedJidList = [senderId];
        await sock.sendMessage(chatId, { 
            text: `⚠️ Attention ! @${senderId.split('@')[0]}, poster des liens n'est pas autorisé.`, 
            mentions: mentionedJidList 
        });
    } else {
        console.log('Aucun lien détecté ou protection non activée pour ce type de lien.');
    }
}

module.exports = {
    handleAntilinkCommand,
    handleLinkDetection,
};
