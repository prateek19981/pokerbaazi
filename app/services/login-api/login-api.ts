import { ApiResponse, ApisauceInstance, create } from 'apisauce'
import { getGeneralApiProblem } from './login-api-problem'
import * as Types from './login-api.types'
import { config } from '@config'

// export interface ApiConfig {
//   API_URL: string
//   API_TIMEOUT: number
// }

export class LoginApi {

  // apisauce: ApisauceInstance

  // config: ApiConfig

  // constructor(config: ApiConfig) {
  //   this.config = config
  // }

  get config() {
    return config
  }

  get apisauce(): ApisauceInstance {
    return create({
      baseURL: this.config.API_URL,
      timeout: this.config.API_TIMEOUT,
      headers: {
        Accept: 'application/json',
      },
    })
  }

  setup() {
  }

  async getUsers(): Promise<Types.GetUsersResult> {
    // make the api call
    const response: ApiResponse<any> = await this.apisauce.get(`/users`)

    // the typical ways to die when calling an api
    if (!response.ok) {
      const problem = getGeneralApiProblem(response)
      if (problem) return problem
    }

    const convertUser = (raw) => {
      return {
        id: raw.id,
        name: raw.name,
      }
    }

    // transform the data into the format we are expecting
    try {
      const rawUsers = response.data
      const resultUsers: Types.User[] = rawUsers.map(convertUser)
      return { kind: 'ok', users: resultUsers }
    } catch {
      return { kind: 'bad-data' }
    }
  }

  async getUser(id: string): Promise<Types.GetUserResult> {
    // make the api call
    const response: ApiResponse<any> = await this.apisauce.get(`/users/${id}`)

    // the typical ways to die when calling an api
    if (!response.ok) {
      const problem = getGeneralApiProblem(response)
      if (problem) return problem
    }

    // transform the data into the format we are expecting
    try {
      const resultUser: Types.User = {
        id: response.data.id,
        name: response.data.name,
      }
      return { kind: 'ok', user: resultUser }
    } catch {
      return { kind: 'bad-data' }
    }
  }

  async login(username, password): Promise<Types.UserAuthResult> {
    const requestData = { userName: username, password }
    const response: ApiResponse<any> = await this.apisauce.post(`/login`, requestData)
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
      return { kind: 'ok', data: resultUser }
    } catch {
      return { kind: 'bad-data' }
    }
  }

  async logout(authToken): Promise<Types.LogoutResult> {
    const response: ApiResponse<any> = await this.apisauce.post(`/logout`, { authToken })

    if (!response.ok) {
      const problem = getGeneralApiProblem(response)
      if (problem) return problem
    }
    return { kind: 'ok' }
  }

}
