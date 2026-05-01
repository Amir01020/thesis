require('dotenv').config({ path: require('path').resolve(__dirname, '..', '.env') });

const base = {
  username: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'architecture_portfolio',
  host: process.env.DB_HOST || 'localhost',
  dialect: 'mysql',
};

module.exports = {
  development: { ...base },
  production: { ...base },
};
