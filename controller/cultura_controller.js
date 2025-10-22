import culturaModel from '../model/cultura_model.js';

class CulturaController {
  
  // CREATE - Criar nova cultura
  async create(req, res) {
    try {
      const { codigo_cultura, nome_cultura, ano_safra } = req.body;

      if (!codigo_cultura || !nome_cultura || !ano_safra) {
        return res.status(400).json({
          status: 'error',
          message: 'Todos os campos são obrigatórios: codigo_cultura, nome_cultura e ano_safra'
        });
      }

      if (!Number.isInteger(ano_safra) || ano_safra < 1900 || ano_safra > 2100) {
        return res.status(400).json({
          status: 'error',
          message: 'Ano da safra inválido'
        });
      }

      const result = await culturaModel.create({ codigo_cultura, nome_cultura, ano_safra });

      res.status(201).json({
        status: 'success',
        message: 'Cultura criada com sucesso',
        data: {
          codigo_cultura,
          nome_cultura,
          ano_safra,
          insertId: result.insertId
        }
      });

    } catch (error) {
      console.error('Erro ao criar cultura:', error.message);
      
      if (error.message === 'Código de cultura já existe') {
        return res.status(409).json({
          status: 'error',
          message: error.message
        });
      }

      res.status(500).json({
        status: 'error',
        message: 'Erro interno ao criar cultura'
      });
    }
  }

  // READ ALL - Listar todas as culturas
  async findAll(req, res) {
    try {
      const culturas = await culturaModel.findAll();

      res.status(200).json({
        status: 'success',
        message: 'Culturas recuperadas com sucesso',
        count: culturas.length,
        data: culturas
      });

    } catch (error) {
      console.error('Erro ao buscar culturas:', error.message);
      res.status(500).json({
        status: 'error',
        message: 'Erro interno ao buscar culturas'
      });
    }
  }

  // READ ONE - Buscar cultura por código
  async findByCodigo(req, res) {
    try {
      const { codigo_cultura } = req.params;

      if (!codigo_cultura) {
        return res.status(400).json({
          status: 'error',
          message: 'Código da cultura é obrigatório'
        });
      }

      const cultura = await culturaModel.findByCodigo(codigo_cultura);

      if (!cultura) {
        return res.status(404).json({
          status: 'error',
          message: 'Cultura não encontrada'
        });
      }

      res.status(200).json({
        status: 'success',
        message: 'Cultura encontrada',
        data: cultura
      });

    } catch (error) {
      console.error('Erro ao buscar cultura:', error.message);
      res.status(500).json({
        status: 'error',
        message: 'Erro interno ao buscar cultura'
      });
    }
  }

  // UPDATE - Atualizar cultura
  async update(req, res) {
    try {
      const { codigo_cultura } = req.params;
      const { nome_cultura, ano_safra } = req.body;

      if (!codigo_cultura) {
        return res.status(400).json({
          status: 'error',
          message: 'Código da cultura é obrigatório'
        });
      }

      if (!nome_cultura || !ano_safra) {
        return res.status(400).json({
          status: 'error',
          message: 'nome_cultura e ano_safra são obrigatórios'
        });
      }

      const culturaExistente = await culturaModel.findByCodigo(codigo_cultura);
      if (!culturaExistente) {
        return res.status(404).json({
          status: 'error',
          message: 'Cultura não encontrada'
        });
      }

      const result = await culturaModel.update(codigo_cultura, { nome_cultura, ano_safra });

      res.status(200).json({
        status: 'success',
        message: 'Cultura atualizada com sucesso',
        data: {
          codigo_cultura,
          nome_cultura,
          ano_safra,
          affectedRows: result.affectedRows
        }
      });

    } catch (error) {
      console.error('Erro ao atualizar cultura:', error.message);
      res.status(500).json({
        status: 'error',
        message: 'Erro interno ao atualizar cultura'
      });
    }
  }

  // DELETE - Deletar cultura
  async delete(req, res) {
    try {
      const { codigo_cultura } = req.params;

      if (!codigo_cultura) {
        return res.status(400).json({
          status: 'error',
          message: 'Código da cultura é obrigatório'
        });
      }

      const culturaExistente = await culturaModel.findByCodigo(codigo_cultura);
      if (!culturaExistente) {
        return res.status(404).json({
          status: 'error',
          message: 'Cultura não encontrada'
        });
      }

      const result = await culturaModel.delete(codigo_cultura);

      res.status(200).json({
        status: 'success',
        message: 'Cultura deletada com sucesso',
        data: {
          codigo_cultura,
          affectedRows: result.affectedRows
        }
      });

    } catch (error) {
      console.error('Erro ao deletar cultura:', error.message);
      res.status(500).json({
        status: 'error',
        message: 'Erro interno ao deletar cultura'
      });
    }
  }
}

export default new CulturaController();