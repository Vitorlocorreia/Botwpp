// NOTA: Troque "[NOME DA ACADEMIA]" pelo nome real da sua academia.
const NOME_ACADEMIA = "ACADEMIA DE JIU-JITSU";

const welcomeMessage = `🥋 OSS! Bem-vindo à ${NOME_ACADEMIA}
Como posso te ajudar?

*1️⃣* - Horários de treino
*2️⃣* - Planos e valores
*3️⃣* - Aula experimental gratuita
*4️⃣* - Endereço / localização
*5️⃣* - Falar com um atendente`;

const schedulesMessage = `*Nossos horários de treino:*

*🥋 Iniciantes:*
Segunda, Quarta, Sexta: 19:00 - 20:00

*🥋 Intermediário:*
Segunda a Sexta: 20:00 - 21:30

*🥋 Avançado:*
Segunda a Sexta: 21:30 - 23:00

*🥋 Infantil (Kids):*
Terça e Quinta: 18:00 - 19:00`;

const plansMessage = `*Nossos planos e valores:*

*Plano Mensal:* R$ 150,00
Acesso livre a todos os treinos do seu nível.

*Plano Trimestral:* R$ 400,00 (Economize R$ 50!)
Acesso livre por 3 meses.

*Plano Família:* Consulte na recepção.
Descontos especiais para membros da mesma família.

Para mais detalhes e matrícula, fale com um de nossos atendentes (digite *5*).`;

// NOTA: Troque pelo seu endereço e link do Google Maps.
const addressMessage = `*Estamos localizados em:*
Rua dos Tatames, 123 - Bairro das Lutas
Cidade/Estado - CEP 12345-678

*Clique no link para abrir no mapa:*
https://maps.google.com/?q=Rua+dos+Tatames,123`;

const humanAttendanceMessage = '👊 Já já um de nossos professores vai te atender!';

const leadCaptureNameMessage = 'Legal! Para agendar sua aula experimental, qual é o seu *nome completo*?';

const leadCapturePhoneMessage = 'E qual o seu *melhor número de telefone* para contato (com DDD)?';

const leadCaptureConfirmationMessage = `✅ Perfeito! Seus dados foram anotados.
Em breve um professor vai entrar em contato para confirmar os detalhes da sua aula experimental.

Obrigado pelo interesse! 🥋`;

const invalidOptionMessage = `😅 Não entendi muito bem.
Escolha uma das opções abaixo para continuar. 👇

${welcomeMessage}`;

module.exports = {
  welcomeMessage,
  schedulesMessage,
  plansMessage,
  addressMessage,
  humanAttendanceMessage,
  leadCaptureNameMessage,
  leadCapturePhoneMessage,
  leadCaptureConfirmationMessage,
  invalidOptionMessage,
};
