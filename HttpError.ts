// Error HTTP tipado para lanzar desde cualquier capa y capturarlo en el middleware
export class HttpError extends Error {
  constructor(
    public readonly statusCode: number,
    message: string,
  ) {
    super(message);
    this.name = 'HttpError';
    Object.setPrototypeOf(this, HttpError.prototype); // fix para instanceof en TS
  }
}
