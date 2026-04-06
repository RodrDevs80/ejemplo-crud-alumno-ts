import { Router } from 'express';
import {
  listarAlumnos,
  obtenerAlumno,
  crearAlumno,
  actualizarAlumno,
  eliminarAlumno,
} from './alumno.controller.ts';
import {
  validateCrearAlumno,
  validateActualizarAlumno,
  validateId,
  validateListQuery,
  handleValidationErrors,
} from './validation.middleware.ts';

const router = Router();

// GET  /api/alumnos          — listar con paginación y filtros
router.get(
  '/',
  validateListQuery,
  handleValidationErrors,
  listarAlumnos,
);

// GET  /api/alumnos/:id      — obtener uno
router.get(
  '/:id',
  validateId,
  handleValidationErrors,
  obtenerAlumno,
);

// POST /api/alumnos          — crear
router.post(
  '/',
  validateCrearAlumno,
  handleValidationErrors,
  crearAlumno,
);

// PATCH /api/alumnos/:id     — actualización parcial
router.patch(
  '/:id',
  validateId,
  validateActualizarAlumno,
  handleValidationErrors,
  actualizarAlumno,
);

// DELETE /api/alumnos/:id    — soft-delete
router.delete(
  '/:id',
  validateId,
  handleValidationErrors,
  eliminarAlumno,
);

export default router;
