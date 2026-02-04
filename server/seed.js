const { Pool } = require('pg');
const dotenv = require('dotenv');

dotenv.config();

const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: process.env.DB_PORT,
});

const products = [
  { title: 'Cilindro hidráulico', category: 'Cilindros', image_url: 'https://images.unsplash.com/photo-1574625074815-468dd895ccf2?auto=format&fit=crop&q=80&w=600' },
  { title: 'Bomba de aceite hidraulico', category: 'Bombas', image_url: 'https://images.unsplash.com/photo-1542461927-41005a5a1e2f?auto=format&fit=crop&q=80&w=600' },
  { title: 'Motor hidráulico', category: 'Motores', image_url: 'https://plus.unsplash.com/premium_photo-1664302152998-385012586da2?auto=format&fit=crop&q=80&w=600' },
  { title: 'Válvula hidráulica viajera', category: 'Válvulas', image_url: 'https://images.unsplash.com/photo-1536406936662-3112b322587f?auto=format&fit=crop&q=80&w=600' },
  { title: 'Válvula hidráulica industrial', category: 'Válvulas', image_url: 'https://images.unsplash.com/photo-1535478442880-9280d50040e5?auto=format&fit=crop&q=80&w=600' },
  { title: 'Válvula de cartucho roscado', category: 'Válvulas', image_url: 'https://images.unsplash.com/photo-1621259182978-fbf93132d53d?auto=format&fit=crop&q=80&w=600' },
  { title: 'Tecnología de accionamiento', category: 'Tecnología', image_url: 'https://images.unsplash.com/photo-1581093450065-0f666ad6a5f9?auto=format&fit=crop&q=80&w=600' },
  { title: 'Componentes neumáticos', category: 'Neumática', image_url: 'https://images.unsplash.com/photo-1581092795360-fd1ca04f0952?auto=format&fit=crop&q=80&w=600' },
  { title: 'Tecnología de transmisión lineal', category: 'Transmisión', image_url: 'https://images.unsplash.com/photo-1534079813876-0bf1a28a1c91?auto=format&fit=crop&q=80&w=600' },
  { title: 'Integración de sistemas', category: 'Sistemas', image_url: 'https://images.unsplash.com/photo-1581092334651-ddf26d9a09d0?auto=format&fit=crop&q=80&w=600' },
  { title: 'Fundición de precisión', category: 'Fundición', image_url: 'https://images.unsplash.com/photo-1558346490-a72e53ae2d4f?auto=format&fit=crop&q=80&w=600' },
  { title: 'Tecnología de sellado', category: 'Sellado', image_url: 'https://images.unsplash.com/photo-1621259181284-486d38e6538d?auto=format&fit=crop&q=80&w=600' },
];

const seedDB = async () => {
  try {
    // Limpiar tabla actual (Opcional, para no duplicar si corres varias veces)
    await pool.query('TRUNCATE TABLE products RESTART IDENTITY');
    console.log('Tabla de productos limpiada.');

    for (const product of products) {
        // Nota: Insertamos la URL externa directamente. 
        // En un sistema real, idealmente descargarías las imágenes, pero para la replica rápida usaremos links.
      await pool.query(
        'INSERT INTO products (title, description, category, image_url) VALUES ($1, $2, $3, $4)',
        [product.title, 'Descripción del componente de alta calidad...', product.category, product.image_url]
      );
    }
    console.log('¡Base de datos poblada con éxito!');
  } catch (err) {
    console.error('Error poblando DB:', err);
  } finally {
    pool.end();
  }
};

seedDB();
