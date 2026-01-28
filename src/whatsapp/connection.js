const {
  default: makeWASocket,
  useMultiFileAuthState,
  DisconnectReason,
  fetchLatestBaileysVersion,
} = require('@whiskeysockets/baileys');
const pino = require('pino');
const qrcode = require('qrcode-terminal');
const handleMessage = require('./messageHandler');

/**
 * Inicia a conexão com o WhatsApp.
 */
async function startWhatsApp() {
  const { state, saveCreds } = await useMultiFileAuthState('auth_info_baileys');
  const { version } = await fetchLatestBaileysVersion();

  console.log(`Usando Baileys v${version.join('.')}`);

  const sock = makeWASocket({
    version,
    auth: state,
    printQRInTerminal: true,
    logger: pino({ level: 'silent' }), // Use 'info' para debug
  });

  // Listener para eventos de conexão
  sock.ev.on('connection.update', (update) => {
    const { connection, lastDisconnect, qr } = update;

    if (qr) {
      console.log('QR Code recebido, escaneie com seu celular.');
      qrcode.generate(qr, { small: true });
    }

    if (connection === 'close') {
      const shouldReconnect =
        lastDisconnect.error?.output?.statusCode !== DisconnectReason.loggedOut;
      console.log(
        'Conexão fechada. Motivo:',
        lastDisconnect.error,
        ' Tentando reconectar:',
        shouldReconnect
      );

      if (shouldReconnect) {
        startWhatsApp();
      }
    } else if (connection === 'open') {
      console.log('✅ Conexão com o WhatsApp estabelecida!');
    }
  });

  // Listener para salvar credenciais
  sock.ev.on('creds.update', saveCreds);

  // Listener para novas mensagens
  sock.ev.on('messages.upsert', (m) => {
    handleMessage(sock, m);
  });
}

module.exports = startWhatsApp;
