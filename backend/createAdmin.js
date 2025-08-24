const bcrypt = require('bcryptjs');
const pool = require('./config/db');

async function createAdminUser() {
  try {
    const email = 'admin@example.com';
    const password = 'admin123';
    const role = 'admin';

    // Hash the password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Insert admin user
    const [result] = await pool.execute(
      'INSERT INTO users (email, password, role) VALUES (?, ?, ?)',
      [email, hashedPassword, role]
    );

    console.log('✅ Admin user created successfully!');
    console.log('📧 Email:', email);
    console.log('🔑 Password:', password);
    console.log('👤 Role:', role);
    console.log('🆔 User ID:', result.insertId);

    process.exit(0);
  } catch (error) {
    if (error.code === 'ER_DUP_ENTRY') {
      console.log('ℹ️ Admin user already exists');
    } else {
      console.error('❌ Error creating admin user:', error);
    }
    process.exit(1);
  }
}

createAdminUser();

