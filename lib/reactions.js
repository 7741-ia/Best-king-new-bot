const fs = require('fs');
const path = require('path');
const isAdmin = require('../lib/isAdmin');

const USER_GROUP_DATA = path.join(__dirname, '../data/userGroupData.json');

// Emojis possibles
const commandEmojis = ['⏳', '⚡', '👀', '✅', '🔥'];

// ================= UTILITAIRES =================

function loadData() {
    if (!fs.existsSync(USER_GROUP_DATA)) return {};
    return JSON.parse(fs.readFileSync(USER_GROUP_DATA));
}

function saveData(data) {
    fs.writeFileSync(USER_GROUP_DATA, JSON.stringify(data, null, 2));
}

function getGroupConfig(groupId) {
    const data = loadData();
    return data.autoReaction?.[groupId] || { enabled: false, delay: 0 };
}

function setGroupConfig(groupId, config) {
    const data = loadData();
    if (!data.autoReaction) data.autoReaction = {};
    data.autoReaction[groupId] = config;
    saveData(data);
}

function getRandomEmoji() {
    return commandEmojis[Math.floor(Math.random() * commandEmojis.length)];
}

// ================= AUTO REACTION =================

async function addCommandReaction(sock, message) {
    try {
        const jid = message.key.remoteJid;
        if (!jid.endsWith('@g.us')) return;

        const config = getGroupConfig(jid);
        if (!config.enabled) return;

        const emoji = getRandomEmoji();
        const delay = config.delay || 0;

        setTimeout(async () => {
            await sock.sendMessage(jid, {
                react: {
                    text: emoji,
                    key: message.key
                }
            });
        }, delay);

    } catch (err) {
        console.error('Erreur auto-réaction :', err);
    }
}

// ================= COMMANDE .areact =================

async function handleAreactCommand(sock, chatId, message, senderId) {
    if (!chatId.endsWith('@g.us')) return;

    const { isSenderAdmin } = await isAdmin(sock, chatId, senderId);
    if (!isSenderAdmin) {
        return sock.sendMessage(chatId, {
            text: '❌ Seuls les admins peuvent utiliser cette commande.',
            quoted: message
        });
    }

    const args = message.message?.conversation?.split(' ') || [];
    const action = args[1];
    const delay = parseInt(args[2]) || 0;

    if (action === 'on') {
        setGroupConfig(chatId, { enabled: true, delay });
        return sock.sendMessage(chatId, {
            text: `✅ Auto-réactions activées\n⏱️ Délai : ${delay} ms`,
            quoted: message
        });
    }

    if (action === 'off') {
        setGroupConfig(chatId, { enabled: false, delay: 0 });
        return sock.sendMessage(chatId, {
            text: '❌ Auto-réactions désactivées pour ce groupe',
            quoted: message
        });
    }

    const current = getGroupConfig(chatId);
    return sock.sendMessage(chatId, {
        text: `📊 *État auto-réactions*
Statut : ${current.enabled ? 'Activé' : 'Désactivé'}
Délai : ${current.delay} ms

Utilisation :
.areact on [delay]
.areact off`,
        quoted: message
    });
}

module.exports = {
    addCommandReaction,
    handleAreactCommand
};
