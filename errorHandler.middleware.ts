import { Request, Response, NextFunction } from 'express';
import { HttpError } from './HttpError.ts';

// Middleware de errores global — centraliza toda la gestión de errores
// Express lo reconoce como error handler por tener 4 parámetros
export const errorHandler = (
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction
): void => {
  console.error(`[ERROR] ${err.name}: ${err.message}`);

  if (err instanceof HttpError) {
    res.status(err.statusCode).json({
      success: false,
      message: err.message,
    });
    return;
  }

  // Error de Sequelize u otro no controlado
  res.status(500).json({
    success: false,
    message: 'Error interno del servidor.',
    ...(process.env.NODE_ENV === 'development' && { detail: err.message }),
  });
};
