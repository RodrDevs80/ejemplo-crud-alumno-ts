import { Sequelize } from 'sequelize';
import dotenv from 'dotenv';

dotenv.config();

// Configuración exclusiva para MySQL
export const sequelize = new Sequelize({
  dialect: 'mysql',
  host: process.env['DB_HOST'] || 'localhost',
  port: Number(process.env['DB_PORT']) || 3306,
  database: process.env['DB_NAME'] || 'crud_alumnos',
  username: process.env['DB_USERR'] || 'root',
  password: process.env['DB_PASSWORD'] || '',
  timezone: '-03:00', // Argentina (UTC-3)
  dialectOptions: {
    // Permite leer campos DATE como string ISO en lugar de objeto Date de JS
    dateStrings: true,
    typeCast: true,
  },
  logging: process.env['NODE_ENV'] === 'development' ? console.log : false,
  define: {
    underscored: true,  // snake_case en la BD, camelCase en el modelo
    timestamps: true,   // createdAt / updatedAt automáticos
    paranoid: true,     // soft-delete: agrega deletedAt en lugar de borrar
  },
});

export const connectDB = async (): Promise<void> => {
  try {
    await sequelize.authenticate();
    console.log('✅  Conexión a la base de datos establecida.');
    // sync({ alter: true }) actualiza columnas sin destruir datos en dev
    await sequelize.sync({ alter: process.env.NODE_ENV === 'development' });
    console.log('✅  Modelos sincronizados con la base de datos.');
  } catch (error) {
    console.error('❌  No se pudo conectar a la base de datos:', error);
    process.exit(1);
  }
};
