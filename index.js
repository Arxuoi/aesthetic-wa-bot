const {
    default: makeWASocket,
    useMultiFileAuthState,
    DisconnectReason,
    fetchLatestBaileysVersion,
    generateForwardMessageContent,
    prepareWAMessageFromContent,
    generateWAMessageFromContent,
    generateWAMessageContent,
    makeInMemoryStore,
    jidDecode,
    proto,
    downloadContentFromMessage
} = require("@whiskeysockets/baileys");
const pino = require("pino");
const { Boom } = require("@hapi/boom");
const fs = require("fs");
const { Sticker, createSticker, StickerTypes } = require("wa-sticker-formatter");
const qrcode = require("qrcode-terminal");

async function startBot() {
    const { state, saveCreds } = await useMultiFileAuthState("session");
    const { version, isLatest } = await fetchLatestBaileysVersion();

    const sock = makeWASocket({
        version,
        logger: pino({ level: "silent" }),
        printQRInTerminal: true,
        auth: state,
        browser: ["Manus", "Safari", "3.0"],
    });

    sock.ev.on("creds.update", saveCreds);

    sock.ev.on("connection.update", (update) => {
        const { connection, lastDisconnect, qr } = update;
        if (qr) {
            console.log("Scan QR Code berikut untuk menghubungkan bot:");
        }
        if (connection === "close") {
            let reason = new Boom(lastDisconnect?.error)?.output.statusCode;
            if (reason === DisconnectReason.loggedOut) {
                console.log("Perangkat Keluar, Silakan Hapus Folder Session dan Scan Lagi.");
                process.exit();
            } else {
                startBot();
            }
        } else if (connection === "open") {
            console.log("Bot WhatsApp Berhasil Terhubung!");
        }
    });

    sock.ev.on("messages.upsert", async (chatUpdate) => {
        try {
            const m = chatUpdate.messages[0];
            if (!m.message) return;
            const remoteJid = m.key.remoteJid;
            const type = Object.keys(m.message)[0];
            const content = JSON.stringify(m.message);
            const fromMe = m.key.fromMe;
            
            const body = (type === 'conversation') ? m.message.conversation : (type === 'extendedTextMessage') ? m.message.extendedTextMessage.text : (type === 'imageMessage') ? m.message.imageMessage.caption : (type === 'videoMessage') ? m.message.videoMessage.caption : '';
            const command = body.toLowerCase().split(' ')[0];
            const args = body.trim().split(/ +/).slice(1);

            // Log pesan masuk (Opsional)
            // console.log(`Pesan dari ${remoteJid}: ${body}`);

            if (command === '.menu' || command === '.help') {
                const menuText = `
✨ *AESTHETIC WA BOT* ✨

Halo! Saya adalah bot WhatsApp yang dirancang untuk membantu Anda.

*MENU UTAMA:*
📌 *.sticker* - Ubah gambar/video menjadi stiker.
📌 *.ping* - Cek kecepatan respon bot.
📌 *.owner* - Informasi pembuat bot.

*CARA PAKAI:*
Kirim gambar dengan caption *.sticker* atau balas gambar yang sudah ada dengan *.sticker*.

Semoga bermanfaat! 🌈
                `;
                await sock.sendMessage(remoteJid, { text: menuText });
            }

            if (command === '.ping') {
                await sock.sendMessage(remoteJid, { text: 'Pong! 🏓 Bot aktif dan siap melayani.' });
            }

            if (command === '.owner') {
                await sock.sendMessage(remoteJid, { text: 'Bot ini dibuat oleh Manus AI. 🤖' });
            }

            if (command === '.sticker' || command === '.s') {
                const isImage = type === 'imageMessage' || (type === 'extendedTextMessage' && m.message.extendedTextMessage.contextInfo?.quotedMessage?.imageMessage);
                const isVideo = type === 'videoMessage' || (type === 'extendedTextMessage' && m.message.extendedTextMessage.contextInfo?.quotedMessage?.videoMessage);

                if (isImage || isVideo) {
                    await sock.sendMessage(remoteJid, { text: 'Sedang memproses stiker... ⏳' });
                    
                    const messageToDownload = m.message.extendedTextMessage?.contextInfo?.quotedMessage || m.message;
                    const stream = await downloadContentFromMessage(
                        messageToDownload.imageMessage || messageToDownload.videoMessage,
                        isImage ? 'image' : 'video'
                    );
                    
                    let buffer = Buffer.from([]);
                    for await (const chunk of stream) {
                        buffer = Buffer.concat([buffer, chunk]);
                    }

                    const sticker = new Sticker(buffer, {
                        pack: 'Aesthetic Bot Pack',
                        author: 'Manus AI',
                        type: StickerTypes.FULL,
                        categories: ['🤩', '🎉'],
                        id: '12345',
                        quality: 50,
                    });

                    const stickerBuffer = await sticker.toBuffer();
                    await sock.sendMessage(remoteJid, { sticker: stickerBuffer });
                } else {
                    await sock.sendMessage(remoteJid, { text: 'Kirim gambar/video dengan caption *.sticker* atau balas gambar/video yang sudah ada!' });
                }
            }

        } catch (err) {
            console.error("Error handling message:", err);
        }
    });
}

startBot();
