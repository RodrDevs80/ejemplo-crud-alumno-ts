import { Op } from 'sequelize';
import { Alumno } from './Alumno.ts';
import {
  CreateAlumnoDto,
  UpdateAlumnoDto,
  AlumnoResponseDto,
  ListAlumnosQuery,
} from './alumno.dto.ts';
import { HttpError } from './HttpError.ts';

// ─── Mapper ──────────────────────────────────────────────────────────────────

const toResponseDto = (alumno: Alumno): AlumnoResponseDto => ({
  id: alumno.id,
  nombre: alumno.nombre,
  apellido: alumno.apellido,
  email: alumno.email,
  dni: alumno.dni,
  fechaNacimiento: alumno.fechaNacimiento.toString(),
  promedio: alumno.promedio ?? null,
  estado: alumno.estado,
  createdAt: alumno.createdAt.toISOString(),
  updatedAt: alumno.updatedAt.toISOString()
});

// ─── Service ─────────────────────────────────────────────────────────────────

export class AlumnoService {

  // ── Listar con paginación y filtros ────────────────────────────────────────
  async listar(query: ListAlumnosQuery) {
    const { page = 1, limit = 10, estado, search } = query;
    const offset = (page - 1) * limit;

    const where: Record<string, unknown> = {};

    if (estado) {
      where['estado'] = estado;
    }

    if (search) {
      where[Op.or as unknown as string] = [
        { nombre: { [Op.like]: `%${search}%` } },
        { apellido: { [Op.like]: `%${search}%` } },
        { email: { [Op.like]: `%${search}%` } },
      ];
    }

    const { rows, count } = await Alumno.findAndCountAll({
      where,
      limit,
      offset,
      order: [['apellido', 'ASC'], ['nombre', 'ASC']],
    });

    return {
      data: rows.map(toResponseDto),
      total: count,
      page,
      totalPages: Math.ceil(count / limit),
    };
  }

  // ── Obtener por ID ─────────────────────────────────────────────────────────
  async obtenerPorId(id: number): Promise<AlumnoResponseDto> {
    const alumno = await Alumno.findByPk(id);
    if (!alumno) throw new HttpError(404, `Alumno con id ${id} no encontrado.`);
    return toResponseDto(alumno);
  }

  // ── Crear ──────────────────────────────────────────────────────────────────
  async crear(dto: CreateAlumnoDto): Promise<AlumnoResponseDto> {
    try {
      const alumno = await Alumno.create({
        ...dto,
        fechaNacimiento: new Date(dto.fechaNacimiento)
      });
      return toResponseDto(alumno);
    } catch (error: unknown) {
      // Errores de unicidad de Sequelize
      if (isSequelizeUniqueError(error)) {
        throw new HttpError(409, 'El email o DNI ya están registrados.');
      }
      throw error;
    }
  }

  // ── Actualizar (PATCH parcial) ─────────────────────────────────────────────
  async actualizar(id: number, dto: UpdateAlumnoDto): Promise<AlumnoResponseDto> {
    const alumno = await Alumno.findByPk(id);
    if (!alumno) throw new HttpError(404, `Alumno con id ${id} no encontrado.`);

    try {
      const updates = {
        ...dto,
        ...(dto.fechaNacimiento && { fechaNacimiento: new Date(dto.fechaNacimiento) }),
      };
      await alumno.update(updates);
      return toResponseDto(alumno);
    } catch (error: unknown) {
      if (isSequelizeUniqueError(error)) {
        throw new HttpError(409, 'El email o DNI ya están registrados.');
      }
      throw error;
    }
  }

  // ── Eliminar (soft-delete gracias a paranoid: true) ────────────────────────
  async eliminar(id: number): Promise<void> {
    const alumno = await Alumno.findByPk(id);
    if (!alumno) throw new HttpError(404, `Alumno con id ${id} no encontrado.`);
    await alumno.destroy(); // setea deletedAt, no borra el registro
  }
}

// ─── Helper ───────────────────────────────────────────────────────────────────

function isSequelizeUniqueError(error: unknown): boolean {
  return (
    typeof error === 'object' &&
    error !== null &&
    'name' in error &&
    (error as { name: string }).name === 'SequelizeUniqueConstraintError'
  );
}
