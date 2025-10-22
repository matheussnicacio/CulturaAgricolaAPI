import connect from '../config/connection.js';

class CulturaModel {
  constructor() {
    this.connection = null;
  }

  async init() {
    if (!this.connection) {
      this.connection = await connect();
    }
    return this.connection;
  }

  async create(cultura) {
    try {
      const con = await this.init();
      const sql = `
        INSERT INTO cultura_agricola 
        (codigo_cultura, nome_cultura, ano_safra) 
        VALUES (?, ?, ?)
      `;
      const values = [cultura.codigo_cultura, cultura.nome_cultura, cultura.ano_safra];
      const [result] = await con.query(sql, values);
      return result;
    } catch (error) {
      if (error.code === 'ER_DUP_ENTRY') {
        throw new Error('Código de cultura já existe');
      }
      throw error;
    }
  }

  async findAll() {
    try {
      const con = await this.init();
      const sql = 'SELECT * FROM cultura_agricola ORDER BY ano_safra DESC, nome_cultura';
      const [rows] = await con.query(sql);
      return rows;
    } catch (error) {
      throw error;
    }
  }

  async findByCodigo(codigo_cultura) {
    try {
      const con = await this.init();
      const sql = 'SELECT * FROM cultura_agricola WHERE codigo_cultura = ?';
      const [rows] = await con.query(sql, [codigo_cultura]);
      return rows[0] || null;
    } catch (error) {
      throw error;
    }
  }

  async update(codigo_cultura, cultura) {
    try {
      const con = await this.init();
      const sql = `
        UPDATE cultura_agricola 
        SET nome_cultura = ?, ano_safra = ? 
        WHERE codigo_cultura = ?
      `;
      const values = [cultura.nome_cultura, cultura.ano_safra, codigo_cultura];
      const [result] = await con.query(sql, values);
      return result;
    } catch (error) {
      throw error;
    }
  }

  async delete(codigo_cultura) {
    try {
      const con = await this.init();
      const sql = 'DELETE FROM cultura_agricola WHERE codigo_cultura = ?';
      const [result] = await con.query(sql, [codigo_cultura]);
      return result;
    } catch (error) {
      throw error;
    }
  }
}

export default new CulturaModel();