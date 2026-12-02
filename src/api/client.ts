import type { ApiClient } from '../types/api'
import { httpApi } from './http'
import { mockApi } from './mock'

export const SUMBER_DATA =
  import.meta.env.VITE_DATA_SOURCE === 'http' ? 'http' : 'mock'

export const api: ApiClient = SUMBER_DATA === 'http' ? httpApi : mockApi

export { ApiError, tidakPerluUlang } from './error'
