/**
 * Configuración de conexión a MongoDB
 * 
 * Este módulo gestiona:
 * - Conexión inicial a la base de datos usando Mongoose
 * - Validación de variables de entorno (DB_URI)
 * - Manejo de eventos de desconexión
 * - Cierre seguro de la conexión al terminar la aplicación
 */

/*
  - Programacion Web II
  - Ejercicio T5: BlockBuster API
  - Ivan Garcia-Arcicollar Lorenzo
  - INSV / 3C
  - 27/02/2026
*/
import mongoose from 'mongoose';

const dbConnect = async () => {
const DB_URI = process.env.MONGODB_URI;
  
  if (!DB_URI) {
    console.error('❌ DB_URI no está definida en .env');
    process.exit(1);
  }
  
  try {
    await mongoose.connect(DB_URI);
    console.log('✅ Conectado a MongoDB');
  } catch (error) {
    console.error('❌ Error conectando a MongoDB:', error.message);
    process.exit(1);
  }
};

// Eventos de conexión
mongoose.connection.on('disconnected', () => {
  console.warn('⚠️ Desconectado de MongoDB');
});

// Cerrar conexión al terminar la app
process.on('SIGINT', async () => {
  await mongoose.connection.close();
  console.log('🔌 Conexión a MongoDB cerrada');
  process.exit(0);
});

export default dbConnect;