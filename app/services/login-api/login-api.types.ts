import { GeneralApiProblem } from './login-api-problem'

export interface User {
  id: number
  name: string
}

export interface AuthResponse {
  status?: string,
  authToken: string,
  userId: string,
  message?: string,
}

export interface GameAuthResponse {
  gameAuthToken: string
}

export type GetUsersResult = { kind: 'ok'; users: User[] } | GeneralApiProblem
export type GetUserResult = { kind: 'ok'; user: User } | GeneralApiProblem
export type UserAuthResult = { kind: 'ok'; data: AuthResponse } | GeneralApiProblem
export type LogoutResult = { kind: 'ok'; } | GeneralApiProblem
export type GameAuthTokenResult = { kind: 'ok'; data: GameAuthResponse } | GeneralApiProblem
