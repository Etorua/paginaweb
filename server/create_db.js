const { Client } = require('pg');
const dotenv = require('dotenv');

dotenv.config();

const config = {
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  password: process.env.DB_PASSWORD,
  port: process.env.DB_PORT,
  database: 'postgres', // Nos conectamos a 'postgres' por defecto para crear la otra DB
};

const createDB = async () => {
    const client = new Client(config);
    try {
        await client.connect();
        
        // Verificar si existe
        const res = await client.query("SELECT 1 FROM pg_database WHERE datname = 'hengli_db'");
        if (res.rowCount === 0) {
            console.log('Creando base de datos hengli_db...');
            await client.query('CREATE DATABASE hengli_db');
            console.log('Base de datos creada exitosamente.');
        } else {
            console.log('La base de datos ya existe.');
        }
    } catch (err) {
        console.error('Error creando base de datos:', err);
    } finally {
        await client.end();
    }
};

createDB();
