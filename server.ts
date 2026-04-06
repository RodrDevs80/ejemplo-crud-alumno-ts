import dotenv from 'dotenv';
dotenv.config();

import app from './app.ts';
import { connectDB } from './database.ts';

const PORT = Number(process.env.PORT) || 3000;

(async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`🚀  Servidor corriendo en http://localhost:${PORT}`);
    console.log(`📚  Endpoints disponibles:`);
    console.log(`    GET    /api/alumnos`);
    console.log(`    GET    /api/alumnos/:id`);
    console.log(`    POST   /api/alumnos`);
    console.log(`    PATCH  /api/alumnos/:id`);
    console.log(`    DELETE /api/alumnos/:id`);
  });
})();
