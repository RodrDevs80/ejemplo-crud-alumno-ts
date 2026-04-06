import { body, param, query, validationResult } from 'express-validator';
import { Request, Response, NextFunction } from 'express';
import { EstadoAlumno } from './Alumno.ts';

// ─── Reglas reutilizables ────────────────────────────────────────────────────

const nombreRule = (campo: string) =>
  body(campo)
    .trim()
    .notEmpty().withMessage(`${campo} es requerido.`)
    .isLength({ min: 2, max: 100 }).withMessage(`${campo} debe tener entre 2 y 100 caracteres.`);

// ─── Validaciones de creación ─────────────────────────────────────────────────

export const validateCrearAlumno = [
  nombreRule('nombre'),
  nombreRule('apellido'),
  body('email').trim().notEmpty().withMessage('El email es requerido.')
    .isEmail().withMessage('El email no es válido.'),
  body('dni').trim().notEmpty().withMessage('El DNI es requerido.'),
  body('fechaNacimiento').notEmpty().withMessage('La fecha de nacimiento es requerida.')
    .isISO8601().withMessage('La fecha debe ser formato ISO 8601 (YYYY-MM-DD).')
    .isBefore(new Date().toISOString()).withMessage('La fecha debe ser en el pasado.'),
  body('promedio').optional({ nullable: true })
    .isFloat({ min: 0, max: 10 }).withMessage('El promedio debe estar entre 0 y 10.'),
  body('estado').optional()
    .isIn(Object.values(EstadoAlumno))
    .withMessage(`Estado debe ser uno de: ${Object.values(EstadoAlumno).join(', ')}.`),
];

// ─── Validaciones de actualización (todos opcionales) ────────────────────────

export const validateActualizarAlumno = [
  nombreRule('nombre').optional(),
  nombreRule('apellido').optional(),
  body('email').optional().trim().isEmail().withMessage('El email no es válido.'),
  body('dni').optional().trim().notEmpty().withMessage('El DNI no puede estar vacío.'),
  body('fechaNacimiento').optional()
    .isISO8601().withMessage('La fecha debe ser formato ISO 8601 (YYYY-MM-DD).')
    .isBefore(new Date().toISOString()).withMessage('La fecha debe ser en el pasado.'),
  body('promedio').optional({ nullable: true })
    .isFloat({ min: 0, max: 10 }).withMessage('El promedio debe estar entre 0 y 10.'),
  body('estado').optional()
    .isIn(Object.values(EstadoAlumno))
    .withMessage(`Estado debe ser uno de: ${Object.values(EstadoAlumno).join(', ')}.`),
];

// ─── Validación de parámetro :id ──────────────────────────────────────────────

export const validateId = [
  param('id').isInt({ min: 1 }).withMessage('El id debe ser un número entero positivo.'),
];

// ─── Validaciones de query params ─────────────────────────────────────────────

export const validateListQuery = [
  query('page').optional().isInt({ min: 1 }).withMessage('page debe ser un entero >= 1.'),
  query('limit').optional().isInt({ min: 1, max: 100 }).withMessage('limit debe estar entre 1 y 100.'),
  query('estado').optional().isIn(Object.values(EstadoAlumno))
    .withMessage(`Estado debe ser uno de: ${Object.values(EstadoAlumno).join(', ')}.`),
  query('search').optional().isString(),
];

// ─── Middleware que ejecuta la validación ─────────────────────────────────────

export const handleValidationErrors = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    res.status(422).json({
      success: false,
      message: 'Error de validación.',
      errors: errors.array(),
    });
    return;
  }
  next();
};
