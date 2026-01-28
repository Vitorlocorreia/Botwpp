const express = require('express');
const startWhatsApp = require('./whatsapp/connection');

const app = express();
const PORT = process.env.PORT || 3000;

// Endpoint de health check
app.get('/health', (req, res) => {
  res.status(200).send('OK');
});

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
  console.log('Iniciando o bot do WhatsApp...');
  startWhatsApp();
});
