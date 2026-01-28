const { saveLead } = require('../services/leadService');
const normalizeText = require('../utils/normalizeText');
const flows = require('./flows');

// Objeto para armazenar o estado da conversa de cada usuário
const userState = {};

/**
 * Função unificada para enviar mensagens.
 * @param {any} sock O socket do Baileys.
 * @param {string} jid O JID do destinatário.
 * @param {string} text O texto a ser enviado.
 */
async function sendMessage(sock, jid, text) {
  try {
    await sock.sendMessage(jid, { text });
  } catch (error) {
    console.error('Erro ao enviar mensagem:', error);
  }
}

/**
 * Manipula as mensagens recebidas.
 * @param {any} sock O socket do Baileys.
 * @param {object} m O objeto da mensagem.
 */
async function handleMessage(sock, m) {
  const message = m.messages[0];
  if (!message.message || message.key.fromMe) {
    return;
  }

  const jid = message.key.remoteJid;
  const conversation = message.message.conversation || message.message.extendedTextMessage?.text || '';
  const normalizedConversation = normalizeText(conversation);

  // --- LÓGICA DO FLUXO DE CAPTAÇÃO DE LEADS ---
  const currentState = userState[jid];

  if (currentState === 'awaiting_name') {
    userState[jid] = { step: 'awaiting_phone', name: conversation };
    await sendMessage(sock, jid, flows.leadCapturePhoneMessage);
    return;
  }

  if (currentState?.step === 'awaiting_phone') {
    const leadName = currentState.name;
    const leadPhone = conversation;
    
    await saveLead(leadName, leadPhone);
    await sendMessage(sock, jid, flows.leadCaptureConfirmationMessage);
    
    delete userState[jid]; // Limpa o estado do usuário
    return;
  }

  // --- LÓGICA DO MENU PRINCIPAL ---

  if (normalizedConversation.includes('1') || normalizedConversation.includes('horario') || normalizedConversation.includes('treino')) {
    await sendMessage(sock, jid, flows.schedulesMessage);
  } else if (normalizedConversation.includes('2') || normalizedConversation.includes('plano') || normalizedConversation.includes('valor') || normalizedConversation.includes('preco')) {
    await sendMessage(sock, jid, flows.plansMessage);
  } else if (normalizedConversation.includes('3') || normalizedConversation.includes('aula') || normalizedConversation.includes('experimental')) {
    userState[jid] = 'awaiting_name'; // Inicia o fluxo de captação de lead
    await sendMessage(sock, jid, flows.leadCaptureNameMessage);
  } else if (normalizedConversation.includes('4') || normalizedConversation.includes('endereco') || normalizedConversation.includes('local')) {
    await sendMessage(sock, jid, flows.addressMessage);
  } else if (normalizedConversation.includes('5') || normalizedConversation.includes('falar') || normalizedConversation.includes('atendente')) {
    await sendMessage(sock, jid, flows.humanAttendanceMessage);
  } else {
    // Se for a primeira mensagem ou uma opção inválida, envia o menu de boas-vindas
    await sendMessage(sock, jid, flows.welcomeMessage);
  }
}

module.exports = handleMessage;
