const { getPool, sql } = require('../config/database');

const solicitarAdocao = async (req, res) => {
  const { pet_id, nome_adotante, email_adotante, telefone, mensagem } = req.body;

  if (!pet_id || !nome_adotante || !email_adotante) {
    return res.status(400).json({ erro: 'Pet, nome e email são obrigatórios.' });
  }

  try {
    const pool = await getPool();

    const pet = await pool.request()
      .input('id', sql.Int, pet_id)
      .query('SELECT id, status FROM pets WHERE id = @id');

    if (pet.recordset.length === 0) {
      return res.status(404).json({ erro: 'Pet não encontrado.' });
    }

    if (pet.recordset[0].status !== 'disponivel') {
      return res.status(400).json({ erro: 'Este pet não está disponível para adoção.' });
    }

    const resultado = await pool.request()
      .input('pet_id',         sql.Int,     pet_id)
      .input('nome_adotante',  sql.NVarChar, nome_adotante)
      .input('email_adotante', sql.NVarChar, email_adotante)
      .input('telefone',       sql.NVarChar, telefone || null)
      .input('mensagem',       sql.NVarChar, mensagem || null)
      .query(`INSERT INTO adocoes (pet_id, nome_adotante, email_adotante, telefone, mensagem)
              OUTPUT INSERTED.*
              VALUES (@pet_id, @nome_adotante, @email_adotante, @telefone, @mensagem)`);

    await pool.request()
      .input('id', sql.Int, pet_id)
      .query("UPDATE pets SET status = 'reservado' WHERE id = @id");

    res.status(201).json({
      mensagem: 'Solicitação enviada! Entraremos em contato em breve.',
      adocao: resultado.recordset[0],
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ erro: 'Erro ao processar solicitação.' });
  }
};

const listarAdocoes = async (req, res) => {
  try {
    const pool = await getPool();
    const resultado = await pool.request().query(
      `SELECT a.*, p.nome AS pet_nome, p.especie AS pet_especie, p.foto_url
       FROM adocoes a
       JOIN pets p ON a.pet_id = p.id
       ORDER BY a.created_at DESC`
    );
    res.json(resultado.recordset);
  } catch (err) {
    console.error(err);
    res.status(500).json({ erro: 'Erro ao buscar solicitações.' });
  }
};

const atualizarStatusAdocao = async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  if (!['aprovado', 'recusado'].includes(status)) {
    return res.status(400).json({ erro: 'Status inválido.' });
  }

  try {
    const pool = await getPool();

    const adocao = await pool.request()
      .input('id', sql.Int, id)
      .query('SELECT * FROM adocoes WHERE id = @id');

    if (adocao.recordset.length === 0) {
      return res.status(404).json({ erro: 'Solicitação não encontrada.' });
    }

    await pool.request()
      .input('status', sql.NVarChar, status)
      .input('id', sql.Int, id)
      .query('UPDATE adocoes SET status = @status WHERE id = @id');

    const novoStatusPet = status === 'aprovado' ? 'adotado' : 'disponivel';
    await pool.request()
      .input('status', sql.NVarChar, novoStatusPet)
      .input('pet_id', sql.Int, adocao.recordset[0].pet_id)
      .query('UPDATE pets SET status = @status WHERE id = @pet_id');

    res.json({ mensagem: `Solicitação ${status} com sucesso!` });
  } catch (err) {
    console.error(err);
    res.status(500).json({ erro: 'Erro ao atualizar solicitação.' });
  }
};

module.exports = { solicitarAdocao, listarAdocoes, atualizarStatusAdocao };
