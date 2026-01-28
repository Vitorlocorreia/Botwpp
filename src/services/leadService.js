const fs = require('fs/promises');
const path = require('path');

const leadsFilePath = path.join(__dirname, '..', 'data', 'leads.json');

/**
 * Salva um novo lead no arquivo JSON.
 * @param {string} name Nome do lead.
 * @param {string} phone Telefone do lead.
 */
async function saveLead(name, phone) {
  try {
    const currentLeads = JSON.parse(await fs.readFile(leadsFilePath, 'utf8'));
    
    const newLead = {
      name,
      phone,
      createdAt: new Date().toISOString(),
    };

    currentLeads.push(newLead);

    await fs.writeFile(leadsFilePath, JSON.stringify(currentLeads, null, 2));
    console.log('Lead salvo com sucesso:', newLead);
  } catch (error) {
    console.error('Erro ao salvar o lead:', error);
  }
}

module.exports = {
  saveLead,
};
