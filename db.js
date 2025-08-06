const oracledb = require('oracledb');

// Load environment variables from .env file
require('dotenv').config();

const dbConfig = {
  user: process.env.DB_USER || 'your_username',
  password: process.env.DB_PASSWORD || 'your_password',
  connectString: process.env.DB_CONNECT_STRING || 'localhost:1521/XE'
};

module.exports = dbConfig;
