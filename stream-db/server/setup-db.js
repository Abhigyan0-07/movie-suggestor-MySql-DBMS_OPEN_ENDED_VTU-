const mysql = require('mysql2/promise');
const fs = require('fs');
const path = require('path');
const dotenv = require('dotenv');

dotenv.config();

async function setupDatabase() {
  console.log('🔄 Connecting to MySQL...');
  
  // Connect without database selected first
  const connection = await mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    multipleStatements: true // Important for running script files
  });

  try {
    console.log('📂 Reading SQL scripts...');
    const schemaSql = fs.readFileSync(path.join(__dirname, '../db/schema.sql'), 'utf8');
    const seedsSql = fs.readFileSync(path.join(__dirname, '../db/seeds.sql'), 'utf8');

    console.log('⚡ Running Schema Script...');
    await connection.query(schemaSql);
    console.log('✅ Database and Tables created.');

    console.log('🌱 Running Seeds Script...');
    // We need to ensure we are using the correct DB for seeds
    await connection.query('USE stream_db;'); 
    await connection.query(seedsSql);
    console.log('✅ Mock data inserted.');

    console.log('🎉 Setup Complete! You can now use the app.');

  } catch (error) {
    console.error('❌ Error setting up database:', error.message);
    if (error.code === 'ER_ACCESS_DENIED_ERROR') {
      console.error('👉 CHECK YOUR PASSWORD in the .env file!');
    }
  } finally {
    await connection.end();
  }
}

setupDatabase();
