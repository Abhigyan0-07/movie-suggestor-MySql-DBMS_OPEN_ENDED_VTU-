const db = require('./db');

async function testConnection() {
  try {
    console.log('Testing connection to MySQL...');
    const [rows] = await db.query('SELECT 1 + 1 AS result');
    console.log('✅ CONNECTION SUCCESSFUL!');
    console.log('Database responded with:', rows[0].result);
    
    const [users] = await db.query('SELECT COUNT(*) as count FROM users');
    console.log(`📊 Current User Count: ${users[0].count}`);
    
    process.exit(0);
  } catch (err) {
    console.error('❌ CONNECTION FAILED');
    console.error(err.message);
    process.exit(1);
  }
}

testConnection();
