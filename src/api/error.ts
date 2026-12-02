export class ApiError extends Error {
  status: number

  constructor(status: number, message: string) {
    super(message)
    this.name = 'ApiError'
    this.status = status
  }
}

export function tidakPerluUlang(e: unknown): boolean {
  return e instanceof ApiError && e.status >= 400 && e.status < 500
}
