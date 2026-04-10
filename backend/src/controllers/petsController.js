const { getPool, sql } = require('../config/database');

const listarPets = async (req, res) => {
  const { especie, porte, status, sexo } = req.query;

  try {
    const pool = await getPool();
    const consulta = pool.request();

    let query = 'SELECT * FROM pets WHERE 1=1';

    if (especie) { query += ' AND especie = @especie'; consulta.input('especie', sql.NVarChar, especie); }
    if (porte)   { query += ' AND porte = @porte';     consulta.input('porte', sql.NVarChar, porte); }
    if (sexo)    { query += ' AND sexo = @sexo';       consulta.input('sexo', sql.NVarChar, sexo); }
    if (status)  { query += ' AND status = @status';   consulta.input('status', sql.NVarChar, status); }
    else         { query += " AND status != 'adotado'"; }

    query += ' ORDER BY created_at DESC';

    const resultado = await consulta.query(query);
    res.json(resultado.recordset);
  } catch (err) {
    console.error(err);
    res.status(500).json({ erro: 'Erro ao buscar pets.' });
  }
};

const buscarPet = async (req, res) => {
  try {
    const pool = await getPool();
    const resultado = await pool.request()
      .input('id', sql.Int, req.params.id)
      .query('SELECT * FROM pets WHERE id = @id');

    if (resultado.recordset.length === 0) {
      return res.status(404).json({ erro: 'Pet não encontrado.' });
    }

    res.json(resultado.recordset[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ erro: 'Erro ao buscar pet.' });
  }
};

const criarPet = async (req, res) => {
  const { nome, especie, raca, idade_anos, porte, sexo, descricao, vacinado, castrado } = req.body;

  if (!nome || !especie) {
    return res.status(400).json({ erro: 'Nome e espécie são obrigatórios.' });
  }

  const foto_url = req.file ? `/uploads/${req.file.filename}` : null;

  try {
    const pool = await getPool();
    const resultado = await pool.request()
      .input('nome',       sql.NVarChar, nome)
      .input('especie',    sql.NVarChar, especie)
      .input('raca',       sql.NVarChar, raca || null)
      .input('idade_anos', sql.Int,      idade_anos ? parseInt(idade_anos) : null)
      .input('porte',      sql.NVarChar, porte || null)
      .input('sexo',       sql.NVarChar, sexo || null)
      .input('descricao',  sql.NVarChar, descricao || null)
      .input('foto_url',   sql.NVarChar, foto_url)
      .input('vacinado',   sql.Bit,      vacinado === 'true' || vacinado === true ? 1 : 0)
      .input('castrado',   sql.Bit,      castrado === 'true' || castrado === true ? 1 : 0)
      .input('usuario_id', sql.Int,      req.usuario.id)
      .query(`INSERT INTO pets (nome, especie, raca, idade_anos, porte, sexo, descricao, foto_url, vacinado, castrado, usuario_id)
              OUTPUT INSERTED.*
              VALUES (@nome, @especie, @raca, @idade_anos, @porte, @sexo, @descricao, @foto_url, @vacinado, @castrado, @usuario_id)`);

    res.status(201).json(resultado.recordset[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ erro: 'Erro ao cadastrar pet.' });
  }
};

const atualizarPet = async (req, res) => {
  const { id } = req.params;
  const { nome, especie, raca, idade_anos, porte, sexo, descricao, vacinado, castrado, status } = req.body;
  const foto_url = req.file ? `/uploads/${req.file.filename}` : undefined;

  try {
    const pool = await getPool();
    const consulta = pool.request().input('id', sql.Int, id);
    const campos = ['updated_at = GETDATE()'];

    if (nome)       { campos.push('nome = @nome');             consulta.input('nome', sql.NVarChar, nome); }
    if (especie)    { campos.push('especie = @especie');       consulta.input('especie', sql.NVarChar, especie); }
    if (raca)       { campos.push('raca = @raca');             consulta.input('raca', sql.NVarChar, raca); }
    if (idade_anos) { campos.push('idade_anos = @idade_anos'); consulta.input('idade_anos', sql.Int, parseInt(idade_anos)); }
    if (porte)      { campos.push('porte = @porte');           consulta.input('porte', sql.NVarChar, porte); }
    if (sexo)       { campos.push('sexo = @sexo');             consulta.input('sexo', sql.NVarChar, sexo); }
    if (descricao)  { campos.push('descricao = @descricao');   consulta.input('descricao', sql.NVarChar, descricao); }
    if (status)     { campos.push('status = @status');         consulta.input('status', sql.NVarChar, status); }
    if (foto_url)   { campos.push('foto_url = @foto_url');     consulta.input('foto_url', sql.NVarChar, foto_url); }
    if (vacinado !== undefined) { campos.push('vacinado = @vacinado'); consulta.input('vacinado', sql.Bit, vacinado ? 1 : 0); }
    if (castrado !== undefined) { campos.push('castrado = @castrado'); consulta.input('castrado', sql.Bit, castrado ? 1 : 0); }

    const resultado = await consulta.query(
      `UPDATE pets SET ${campos.join(', ')} OUTPUT INSERTED.* WHERE id = @id`
    );

    if (resultado.recordset.length === 0) {
      return res.status(404).json({ erro: 'Pet não encontrado.' });
    }

    res.json(resultado.recordset[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ erro: 'Erro ao atualizar pet.' });
  }
};

const deletarPet = async (req, res) => {
  try {
    const pool = await getPool();
    const resultado = await pool.request()
      .input('id', sql.Int, req.params.id)
      .query('DELETE FROM pets OUTPUT DELETED.id WHERE id = @id');

    if (resultado.recordset.length === 0) {
      return res.status(404).json({ erro: 'Pet não encontrado.' });
    }

    res.json({ mensagem: 'Pet removido com sucesso.' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ erro: 'Erro ao deletar pet.' });
  }
};

module.exports = { listarPets, buscarPet, criarPet, atualizarPet, deletarPet };
