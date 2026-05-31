import { login as apiLogin, register as apiRegister } from './api'

export const login = (payload) => apiLogin(payload)

export const register = (payload) => apiRegister(payload)
