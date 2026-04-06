# CRUD Alumnos — Node.js + TypeScript + Sequelize

## Estructura del proyecto

```
src/
├── config/
│   └── database.ts          # Conexión y configuración de Sequelize
├── models/
│   └── Alumno.ts            # Modelo con tipos inferidos, validaciones y soft-delete
├── dtos/
│   └── alumno.dto.ts        # Interfaces de entrada/salida (CreateDto, UpdateDto, ResponseDto)
├── services/
│   └── alumno.service.ts    # Lógica de negocio + mapper a DTO de respuesta
├── controllers/
│   └── alumno.controller.ts # Capa HTTP delgada, delega al service
├── routes/
│   └── alumno.routes.ts     # Rutas + composición de middlewares de validación
├── middlewares/
│   ├── validation.middleware.ts    # Reglas express-validator
│   └── errorHandler.middleware.ts  # Manejo global de errores
├── errors/
│   └── HttpError.ts         # Error HTTP tipado
├── app.ts                   # Express app
└── server.ts                # Entry point
```

## Buenas prácticas aplicadas

- **Separación en capas**: Rutas → Controller → Service → Model
- **DTOs**: Tipado explícito de entradas y salidas, sin exponer el modelo ORM
- **InferAttributes**: Tipado automático de Sequelize, sin interfaces duplicadas
- **Soft-delete**: `paranoid: true` — los registros se marcan con `deletedAt`, no se eliminan físicamente
- **Validaciones en dos niveles**: express-validator (HTTP) + Sequelize validators (BD)
- **Errores tipados**: `HttpError` propagado al middleware global
- **Paginación y filtros**: `findAndCountAll` con `Op.like` para búsqueda
- **Mapper centralizado**: función `toResponseDto` en el service
- **Configuración por entorno**: SQLite en dev, fácil de cambiar a Postgres/MySQL

## Instalación y ejecución

```bash
# 1. Instalar dependencias
npm install

# 2. Configurar variables de entorno
cp .env.example .env

# 3. Ejecutar en desarrollo (hot-reload)
npm run dev
```

## Ejemplos de requests

### Crear alumno
```http
POST /api/alumnos
Content-Type: application/json

{
  "nombre": "Juan",
  "apellido": "García",
  "email": "juan@example.com",
  "dni": "30123456",
  "fechaNacimiento": "2000-05-15",
  "promedio": 8.5
}
```

### Listar con paginación y búsqueda
```http
GET /api/alumnos?page=1&limit=5&search=juan&estado=ACTIVO
```

### Actualizar parcialmente
```http
PATCH /api/alumnos/1
Content-Type: application/json

{
  "promedio": 9.2,
  "estado": "EGRESADO"
}
```

### Eliminar (soft-delete)
```http
DELETE /api/alumnos/1
```
→ El registro queda en BD con `deleted_at` seteado.

## Respuesta estándar

```json
{
  "success": true,
  "data": {
    "id": 1,
    "nombre": "Juan",
    "apellido": "García",
    "nombreCompleto": "Juan García",
    "email": "juan@example.com",
    "dni": "30123456",
    "fechaNacimiento": "2000-05-15",
    "promedio": 8.5,
    "estado": "ACTIVO",
    "createdAt": "2024-04-06T10:00:00.000Z",
    "updatedAt": "2024-04-06T10:00:00.000Z"
  }
}
```
