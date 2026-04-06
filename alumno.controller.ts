import { Request, Response, NextFunction } from 'express';
import { AlumnoService } from './alumno.service.ts';
import { CreateAlumnoDto, UpdateAlumnoDto, ListAlumnosQuery } from './alumno.dto.ts';
import { EstadoAlumno } from './Alumno.ts';

const service = new AlumnoService();

// El controlador es una capa delgada: solo transforma HTTP ↔ DTO y delega al service.

export const listarAlumnos = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const query: ListAlumnosQuery = {
      page: req.query['page'] ? Number(req.query['page']) : 1,
      limit: req.query['limit'] ? Number(req.query['limit']) : 10,
      estado: req.query['estado'] as EstadoAlumno | undefined,
      search: req.query['search'] as string | undefined,
    };
    const result = await service.listar(query);
    res.json({ success: true, ...result });
  } catch (err) {
    next(err);
  }
};

export const obtenerAlumno = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const data = await service.obtenerPorId(Number(req.params['id']));
    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
};

export const crearAlumno = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const dto: CreateAlumnoDto = req.body as CreateAlumnoDto;
    const data = await service.crear(dto);
    res.status(201).json({ success: true, data });
  } catch (err) {
    next(err);
  }
};

export const actualizarAlumno = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const dto: UpdateAlumnoDto = req.body as UpdateAlumnoDto;
    const data = await service.actualizar(Number(req.params['id']), dto);
    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
};

export const eliminarAlumno = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    await service.eliminar(Number(req.params['id']));
    res.status(204).send();
  } catch (err) {
    next(err);
  }
};
