import express from 'express';
import alumnoRoutes from './alumno.routes.ts';
import { errorHandler } from './errorHandler.middleware.ts';

const app = express();

// ─── Middlewares globales ─────────────────────────────────────────────────────
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ─── Rutas ────────────────────────────────────────────────────────────────────
app.use('/api/alumnos', alumnoRoutes);

// Health-check
app.get('/health', (_req, res) => res.json({ status: 'ok' }));

// ─── Manejo de errores (siempre al final) ─────────────────────────────────────
app.use(errorHandler);

export default app;
