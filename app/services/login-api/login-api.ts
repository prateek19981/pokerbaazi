import { ApiResponse, ApisauceInstance, create } from 'apisauce'
import { getGeneralApiProblem } from './login-api-problem'
import * as Types from './login-api.types'
import { config } from '@config'
import { getSignInParams } from '@utils'

export interface ApiConfig {
  API_URL: string
  API_TIMEOUT: number
}

export class LoginApi {

  apiSauce: ApisauceInstance

  config: ApiConfig

  constructor(config: ApiConfig) {
    this.config = config
  }

  setup() {
    this.apiSauce = create({
      baseURL: this.config.API_URL,
      timeout: this.config.API_TIMEOUT,
      headers: { Accept: 'application/json' },
    })
  }

  async getUsers(): Promise<Types.GetUsersResult> {
    // make the account-api-invokes call
    const response: ApiResponse<any> = await this.apiSauce.get(`/users`)

    // the typical ways to die when calling an account-api-invokes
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
    // make the account-api-invokes call
    const response: ApiResponse<any> = await this.apiSauce.get(`/users/${id}`)

    // the typical ways to die when calling an account-api-invokes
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
    const response: ApiResponse<any> = await this.apiSauce.post(`/login`, requestData)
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

  async getGameToken(firebaseIdToken: string, userId: string): Promise<Types.GameAuthTokenResult> {
    const signInParams = await getSignInParams()
    const requestData = {
      'firebase_id_token': firebaseIdToken,
      'user_id': userId,
      ...signInParams,
    }
    const response: ApiResponse<any> = await this.apiSauce.post(`/v2/login-token`, requestData)
    if (!response.ok) {
      const problem = getGeneralApiProblem(response)
      if (problem) return problem
    }
    if (response.data.status === 'error') {
      return response.data.message
    }

    try {
      const gameAuthResult: Types.GameAuthResponse = {
        ...response.data.response[0]
      }
      return { kind: 'ok', data: gameAuthResult }
    } catch {
      return { kind: 'bad-data' }
    }
  }

  async logout(authToken): Promise<Types.LogoutResult> {
    const response: ApiResponse<any> = await this.apiSauce.post(`/logout`, { authToken })

    if (!response.ok) {
      const problem = getGeneralApiProblem(response)
      if (problem) return problem
    }
    return { kind: 'ok' }
  }

}
