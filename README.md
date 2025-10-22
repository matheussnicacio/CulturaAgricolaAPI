# 🌾 API Cultura Agrícola

> **Projeto Acadêmico - N2 Server-Side**  
> API REST para gerenciamento de culturas agrícolas desenvolvida como avaliação da disciplina de Desenvolvimento Server-Side.

## 📋 Sobre o Projeto

Este projeto consiste em uma API RESTful completa para gerenciar informações sobre culturas agrícolas, incluindo operações CRUD (Create, Read, Update, Delete). A aplicação foi desenvolvida utilizando Node.js, Express e MySQL, seguindo o padrão arquitetural MVC (Model-View-Controller).

### 🎯 Objetivos do Projeto

- Implementar uma API REST funcional
- Aplicar conceitos de arquitetura MVC
- Realizar operações CRUD em banco de dados
- Implementar validações e tratamento de erros
- Utilizar boas práticas de desenvolvimento

## 🛠️ Tecnologias Utilizadas

- **Node.js** - Ambiente de execução JavaScript
- **Express** - Framework web para Node.js
- **MySQL** - Sistema de gerenciamento de banco de dados
- **MySQL2** - Driver MySQL para Node.js com suporte a Promises
- **Nodemon** - Ferramenta para desenvolvimento (reinicialização automática)

## 📁 Estrutura do Projeto

```
APIN2CULTURAAGRICOLA/
│
├── config/
│   └── connection.js          # Configuração da conexão com MySQL
│
├── controller/
│   └── cultura_controller.js  # Controlador com lógica de negócio
│
├── database/
│   └── schema.sql             # Script de criação do banco de dados
│
├── model/
│   └── cultura_model.js       # Model para acesso aos dados
│
├── routes/
│   └── cultura_routes.js      # Definição das rotas da API
│
├── app.js                     # Arquivo principal da aplicação
├── package.json               # Dependências e scripts do projeto
└── README.md                  # Documentação do projeto
```

### 📂 Descrição dos Diretórios

- **config/**: Configurações da aplicação (conexão com banco de dados)
- **controller/**: Lógica de negócio e processamento das requisições
- **database/**: Scripts SQL para criação e população do banco
- **model/**: Camada de acesso aos dados (comunicação com o banco)
- **routes/**: Definição dos endpoints da API

## 🚀 Como Executar o Projeto

### Pré-requisitos

Antes de começar, você precisa ter instalado:

- [Node.js](https://nodejs.org/) (versão 14 ou superior)
- [MySQL](https://www.mysql.com/) (versão 5.7 ou superior)
- Um cliente de API (Postman, Thunder Client, Insomnia, etc.)

### Passo 1: Clonar o Repositório

```bash
git clone <url-do-repositorio>
cd APIN2CULTURAAGRICOLA
```

### Passo 2: Instalar Dependências

```bash
npm install
```

### Passo 3: Configurar o Banco de Dados

1. Inicie o MySQL
2. Execute o script SQL localizado em `database/schema.sql`:

```bash
mysql -u root -p < database/schema.sql
```

Ou através de um cliente MySQL (MySQL Workbench, phpMyAdmin, etc.):
- Abra o arquivo `schema.sql`
- Execute o script

### Passo 4: Configurar a Conexão (Opcional)

Se necessário, ajuste as credenciais do banco de dados em `config/connection.js`:

```javascript
const connection = await mysql2.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',        // Sua senha do MySQL
  database: 'agricultura',
  port: 3306
});
```

### Passo 5: Iniciar o Servidor

**Modo de produção:**
```bash
npm start
```

**Modo de desenvolvimento (com nodemon):**
```bash
npm run dev
```

O servidor estará rodando em: `http://localhost:8080`

### Passo 6: Testar a API

Acesse `http://localhost:8080` no navegador para ver a página inicial com a documentação dos endpoints.

## 📡 Endpoints da API

### Base URL
```
http://localhost:8080/api
```

### Rotas Disponíveis

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| `GET` | `/cultura` | Lista todas as culturas |
| `GET` | `/cultura/:codigo_cultura` | Busca uma cultura específica |
| `POST` | `/cultura` | Cria uma nova cultura |
| `PUT` | `/cultura/:codigo_cultura` | Atualiza uma cultura existente |
| `DELETE` | `/cultura/:codigo_cultura` | Deleta uma cultura |

### Exemplos de Uso

#### 📌 Criar uma Nova Cultura

**Request:**
```http
POST http://localhost:8080/api/cultura
Content-Type: application/json

{
  "codigo_cultura": "SOJA-2024",
  "nome_cultura": "Soja",
  "ano_safra": 2024
}
```

**Response (201 Created):**
```json
{
  "status": "success",
  "message": "Cultura criada com sucesso",
  "data": {
    "codigo_cultura": "SOJA-2024",
    "nome_cultura": "Soja",
    "ano_safra": 2024,
    "insertId": 1
  }
}
```

#### 📌 Listar Todas as Culturas

**Request:**
```http
GET http://localhost:8080/api/cultura
```

**Response (200 OK):**
```json
{
  "status": "success",
  "message": "Culturas recuperadas com sucesso",
  "count": 3,
  "data": [
    {
      "id": 1,
      "codigo_cultura": "SOJA-2024",
      "nome_cultura": "Soja",
      "ano_safra": 2024,
      "created_at": "2024-10-22T10:00:00.000Z",
      "updated_at": "2024-10-22T10:00:00.000Z"
    }
  ]
}
```

#### 📌 Buscar Cultura por Código

**Request:**
```http
GET http://localhost:8080/api/cultura/SOJA-2024
```

**Response (200 OK):**
```json
{
  "status": "success",
  "message": "Cultura encontrada",
  "data": {
    "id": 1,
    "codigo_cultura": "SOJA-2024",
    "nome_cultura": "Soja",
    "ano_safra": 2024,
    "created_at": "2024-10-22T10:00:00.000Z",
    "updated_at": "2024-10-22T10:00:00.000Z"
  }
}
```

#### 📌 Atualizar uma Cultura

**Request:**
```http
PUT http://localhost:8080/api/cultura/SOJA-2024
Content-Type: application/json

{
  "nome_cultura": "Soja Transgênica",
  "ano_safra": 2024
}
```

**Response (200 OK):**
```json
{
  "status": "success",
  "message": "Cultura atualizada com sucesso",
  "data": {
    "codigo_cultura": "SOJA-2024",
    "nome_cultura": "Soja Transgênica",
    "ano_safra": 2024,
    "affectedRows": 1
  }
}
```

#### 📌 Deletar uma Cultura

**Request:**
```http
DELETE http://localhost:8080/api/cultura/SOJA-2024
```

**Response (200 OK):**
```json
{
  "status": "success",
  "message": "Cultura deletada com sucesso",
  "data": {
    "codigo_cultura": "SOJA-2024",
    "affectedRows": 1
  }
}
```

## 🔍 Validações Implementadas

A API possui validações para garantir a integridade dos dados:

- ✅ Todos os campos obrigatórios devem ser preenchidos
- ✅ O código da cultura deve ser único
- ✅ O ano da safra deve estar entre 1900 e 2100
- ✅ Verificação de existência antes de atualizar/deletar
- ✅ Tratamento de erros de duplicação (código único)

### Códigos de Status HTTP

| Código | Significado |
|--------|-------------|
| `200` | OK - Requisição bem-sucedida |
| `201` | Created - Recurso criado com sucesso |
| `400` | Bad Request - Dados inválidos |
| `404` | Not Found - Recurso não encontrado |
| `409` | Conflict - Conflito (ex: código duplicado) |
| `500` | Internal Server Error - Erro no servidor |

## 🗄️ Estrutura do Banco de Dados

### Tabela: `cultura_agricola`

| Campo | Tipo | Descrição |
|-------|------|-----------|
| `id` | INT | Identificador único (auto increment) |
| `codigo_cultura` | VARCHAR(50) | Código único da cultura |
| `nome_cultura` | VARCHAR(100) | Nome da cultura |
| `ano_safra` | INT | Ano da safra |
| `created_at` | TIMESTAMP | Data de criação |
| `updated_at` | TIMESTAMP | Data da última atualização |

**Índices:**
- Primary Key: `id`
- Unique Key: `codigo_cultura`
- Index: `ano_safra`

## 🧪 Testando a API

### Com Thunder Client (VS Code)

1. Instale a extensão Thunder Client no VS Code
2. Crie uma nova requisição
3. Configure o método HTTP (GET, POST, PUT, DELETE)
4. Insira a URL do endpoint
5. Para POST/PUT, adicione o header `Content-Type: application/json`
6. Insira o body em formato JSON
7. Clique em "Send"

### Com Postman

1. Abra o Postman
2. Crie uma nova requisição (Ctrl+N)
3. Selecione o método HTTP
4. Insira a URL
5. Para POST/PUT:
   - Vá em "Headers" e adicione `Content-Type: application/json`
   - Vá em "Body", selecione "raw" e "JSON"
   - Insira o JSON
6. Clique em "Send"

## 📝 Scripts Disponíveis

```json
{
  "start": "node app.js",      // Inicia o servidor
  "dev": "nodemon app.js"      // Inicia com nodemon (dev)
}
```

## 🐛 Solução de Problemas

### Erro de Conexão com MySQL

```
❌ Erro ao conectar ao BD MySQL: Access denied
```

**Solução:** Verifique as credenciais em `config/connection.js`

### Porta 8080 já em uso

```
Error: listen EADDRINUSE: address already in use :::8080
```

**Solução:** Mate o processo ou altere a porta em `app.js`

```bash
# Windows
netstat -ano | findstr :8080
taskkill /PID <PID> /F

# Linux/Mac
lsof -i :8080
kill -9 <PID>
```

### Tabela não existe

```
❌ Error: Table 'agricultura.cultura_agricola' doesn't exist
```

**Solução:** Execute o arquivo `database/schema.sql` no MySQL

## 👨‍💻 Desenvolvimento

Este projeto foi desenvolvido como parte da avaliação N2 da disciplina de **Desenvolvimento Server-Side**, aplicando conceitos de:

- Arquitetura MVC
- APIs RESTful
- Operações CRUD
- Validação de dados
- Tratamento de erros
- Conexão com banco de dados
- Boas práticas de programação

## 📄 Licença

Este projeto é acadêmico e foi desenvolvido para fins educacionais.

---

**Desenvolvido para a disciplina de Server-Side** 🎓  
**Avaliação N2** | 2024
