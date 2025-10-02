const mysql = require('mysql2');
require('dotenv').config();

console.log('🔌 Initializing Database Connection...');

// Database configuration with fallbacks
const dbConfig = {
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    database: process.env.DB_NAME || 'luct_reporting',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
    reconnect: true
};

// Add password only if it exists and is not empty
if (process.env.DB_PASSWORD && process.env.DB_PASSWORD.trim() !== '') {
    dbConfig.password = process.env.DB_PASSWORD;
    console.log('   Password: Provided');
} else {
    console.log('   Password: None (using empty password)');
}

console.log('   Host:', dbConfig.host);
console.log('   User:', dbConfig.user);
console.log('   Database:', dbConfig.database);

let pool;

try {
    // Create connection pool
    pool = mysql.createPool(dbConfig);
    console.log('✅ Database pool created successfully');
} catch (error) {
    console.error('❌ Failed to create database pool:', error.message);
    pool = null;
}

// Test connection function
const testConnection = async () => {
    if (!pool) {
        console.log('❌ No database pool available');
        return false;
    }

    try {
        const connection = await pool.promise().getConnection();
        console.log('✅ Database connection test: SUCCESS');
        connection.release();
        return true;
    } catch (error) {
        console.error('❌ Database connection test: FAILED -', error.message);
        return false;
    }
};

// Enhanced execute function that handles errors gracefully
const executeQuery = async (query, params = []) => {
    if (!pool) {
        throw new Error('Database pool not available');
    }

    try {
        const [results] = await pool.promise().execute(query, params);
        return results;
    } catch (error) {
        console.error('❌ Database query error:', error.message);
        throw error;
    }
};

// Safe database wrapper
const db = {
    // Test if database is available
    isConnected: () => pool !== null,

    // Execute query with error handling
    execute: executeQuery,

    // Get connection from pool
    getConnection: () => {
        if (!pool) {
            throw new Error('Database pool not available');
        }
        return pool.promise().getConnection();
    },

    // Test connection
    test: testConnection
};

// Auto-test connection on startup
testConnection().then(success => {
    if (success) {
        console.log('🎉 Database is ready for queries');
    } else {
        console.log('⚠️  Database not available - using fallback mode');
    }
});

module.exports = db;