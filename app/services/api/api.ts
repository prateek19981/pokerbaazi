import {ApiResponse, ApisauceInstance, create} from 'apisauce'
import {getGeneralApiProblem} from './api-problem'
import * as Types from './api.types'

export interface ApiConfig {
  API_URL: string
  API_TIMEOUT: number
}

export class Api {

  client: ApisauceInstance

  config: ApiConfig

  constructor(config: ApiConfig) {
    this.config = config
  }

  setup() {

    console.log('Calling API::setup: ', this.config)

    this.client = create({
      baseURL: this.config.API_URL,
      timeout: this.config.API_TIMEOUT,
      headers: {
        Accept: 'application/json',
      },
    })
  }

  async getUsers(): Promise<Types.GetUsersResult> {
    const response: ApiResponse<any> = await this.client.get(`/users`)
    if (!response.ok) {
      const problem = getGeneralApiProblem(response)
      if (problem) return problem
    }
    const convertUser = raw => {
      return {
        id: raw.id,
        name: raw.name,
      }
    }
    try {
      const rawUsers = response.data
      const resultUsers: Types.User[] = rawUsers.map(convertUser)
      return {kind: 'ok', users: resultUsers}
    } catch {
      return {kind: 'bad-data'}
    }
  }

  async getUser(id: string): Promise<Types.GetUserResult> {
    const response: ApiResponse<any> = await this.client.get(`/users/${id}`)
    if (!response.ok) {
      const problem = getGeneralApiProblem(response)
      if (problem) return problem
    }
    try {
      const resultUser: Types.User = {
        id: response.data.id,
        name: response.data.name,
      }
      return {kind: 'ok', user: resultUser}
    } catch {
      return {kind: 'bad-data'}
    }
  }

  async login(username, password): Promise<Types.UserAuthResult> {
    const requestData = {userName: username, password}
    const response: ApiResponse<any> = await this.client.post('/login', requestData)
    if (!response.ok) {
      const problem = getGeneralApiProblem(response)
      if (problem) return problem
    }
    if (response.data.status === 'error') {
      return response.data.message
    }
    try {
      const resultUser: Types.AuthResponse = {
        userId: response.data.userId,
        authToken: response.data.authToken,
      }
      return {kind: 'ok', data: resultUser}
    } catch {
      return {kind: 'bad-data'}
    }
  }

  async logout(authToken): Promise<Types.LogoutResult> {
    const response: ApiResponse<any> = await this.client.post('/logout', {authToken})
    if (!response.ok) {
      const problem = getGeneralApiProblem(response)
      if (problem) return problem
    }
    return {kind: 'ok'}
  }

}
