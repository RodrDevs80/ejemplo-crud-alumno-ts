import {
  Model,
  DataTypes,
  InferAttributes,
  InferCreationAttributes,
  CreationOptional,
} from 'sequelize';
import { sequelize } from './database.ts';

// ─── Enums ───────────────────────────────────────────────────────────────────

export enum EstadoAlumno {
  ACTIVO = 'ACTIVO',
  INACTIVO = 'INACTIVO',
  EGRESADO = 'EGRESADO',
  SUSPENDIDO = 'SUSPENDIDO',
}

// ─── Modelo ──────────────────────────────────────────────────────────────────

/*
 * InferAttributes / InferCreationAttributes: tipado automático basado en los
 * atributos declarados, sin necesidad de interfaces duplicadas.
 * CreationOptional<T>: campos que Sequelize genera al crear (id, timestamps, etc.)
 */
export class Alumno extends Model<
  InferAttributes<Alumno>,
  InferCreationAttributes<Alumno>
> {
  declare id: CreationOptional<number>;
  declare nombre: string;
  declare apellido: string;
  declare email: string;
  declare dni: string;
  declare fechaNacimiento: Date;
  declare promedio: CreationOptional<number | null>;
  declare estado: CreationOptional<EstadoAlumno>;

  // Timestamps gestionados por Sequelize
  declare readonly createdAt: CreationOptional<Date>;
  declare readonly updatedAt: CreationOptional<Date>;
  declare readonly deletedAt: CreationOptional<Date | null>; // paranoid (soft-delete)
}

// ─── Definición de columnas ──────────────────────────────────────────────────

Alumno.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    nombre: {
      type: DataTypes.STRING(100),
      allowNull: false,
      validate: {
        notEmpty: { msg: 'El nombre no puede estar vacío.' },
        len: { args: [2, 100], msg: 'El nombre debe tener entre 2 y 100 caracteres.' },
      },
    },
    apellido: {
      type: DataTypes.STRING(100),
      allowNull: false,
      validate: {
        notEmpty: { msg: 'El apellido no puede estar vacío.' },
        len: { args: [2, 100], msg: 'El apellido debe tener entre 2 y 100 caracteres.' },
      },
    },
    email: {
      type: DataTypes.STRING(255),
      allowNull: false,
      unique: { name: 'unique_email', msg: 'El email ya está registrado.' },
      validate: {
        isEmail: { msg: 'El email no tiene un formato válido.' },
      },
    },
    dni: {
      type: DataTypes.STRING(20),
      allowNull: false,
      unique: { name: 'unique_dni', msg: 'El DNI ya está registrado.' },
      validate: {
        notEmpty: { msg: 'El DNI no puede estar vacío.' },
      },
    },
    fechaNacimiento: {
      type: DataTypes.DATEONLY,
      allowNull: false,
      validate: {
        isDate: { msg: 'La fecha de nacimiento no es válida.', args: true },
        isBefore: {
          args: new Date().toISOString(),
          msg: 'La fecha de nacimiento debe ser en el pasado.',
        },
      },
    },
    promedio: {
      type: DataTypes.FLOAT,
      allowNull: true,
      defaultValue: null,
      validate: {
        min: { args: [0], msg: 'El promedio no puede ser negativo.' },
        max: { args: [10], msg: 'El promedio no puede superar 10.' },
      },
    },
    estado: {
      type: DataTypes.ENUM(...Object.values(EstadoAlumno)),
      allowNull: false,
      defaultValue: EstadoAlumno.ACTIVO,
    },
    createdAt: DataTypes.DATE,
    updatedAt: DataTypes.DATE,
    deletedAt: DataTypes.DATE
  },
  {
    sequelize,
    tableName: 'alumnos',
    modelName: 'Alumno',
  }
);
