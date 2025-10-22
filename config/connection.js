import mysql2 from 'mysql2/promise';

export default async function connect() {
  if (global.connection && global.connection.state !== 'disconnected') {
    return global.connection;
  }
  
  try {
    const connection = await mysql2.createConnection({
      host: 'localhost',
      user: 'root',
      password: '',
      database: 'agricultura',
      port: 3306
    });
    
    console.log("✅ Conectado ao BD MySQL");
    global.connection = connection;
    return connection;
  } catch (error) {
    console.error("❌ Erro ao conectar ao BD MySQL:", error.message);
    throw new Error('Falha na conexão com o banco de dados');
  }
}