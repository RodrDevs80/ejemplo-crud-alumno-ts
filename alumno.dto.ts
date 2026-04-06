import { EstadoAlumno } from './Alumno.ts';

// DTO de creación — todos los campos requeridos salvo los opcionales
export interface CreateAlumnoDto {
  nombre: string;
  apellido: string;
  email: string;
  dni: string;
  fechaNacimiento: string; // ISO: 'YYYY-MM-DD'
  promedio?: number | null;
  estado?: EstadoAlumno;
}

// DTO de actualización — todos los campos son opcionales (PATCH semántico)
export type UpdateAlumnoDto = Partial<CreateAlumnoDto>;

// DTO de respuesta — lo que devuelve la API al cliente
export interface AlumnoResponseDto {
  id: number;
  nombre: string;
  apellido: string;
  email: string;
  dni: string;
  fechaNacimiento: string;
  promedio: number | null;
  estado: EstadoAlumno;
  createdAt: string;
  updatedAt: string;
}

// Parámetros de consulta para listar alumnos
export interface ListAlumnosQuery {
  page?: number;
  limit?: number;
  estado?: EstadoAlumno;
  search?: string; // busca en nombre, apellido o email
}
