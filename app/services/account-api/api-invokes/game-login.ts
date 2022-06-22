import ApiService from '../network/api-service'
import { BaseApiHandler, DefaultResult, GameLoginApiRequest } from '../network/api-types'

import { API_PATH, API_SUCCESS } from '../network/api-constants'
import { config } from '@config'
import { getGameLoginParams } from '@utils'

export class GameLogin implements BaseApiHandler {
  /**
   * Function to invoke POST API to fetch game token
   */
  async invoke(): Promise<DefaultResult> {
    const gameLoginParams: GameLoginApiRequest = await getGameLoginParams()
    const response = await ApiService.getInstance().post(
      `${API_PATH.GET_LOGIN_TOKEN}`,
      gameLoginParams,
      {
        baseURL: config.GAME_LOGIN_URL,
        transformResponse: this.transformResponse,
        transformRequest: this.transformRequest,
      },
    )
    return { kind: response.kind, msg: response.data }
  }

  transformResponse = (res) => {
    if (res.status === API_SUCCESS && res.data?.code === 200 && res.data?.response) {
      return res.data?.response
    }
    return res
  }

  transformRequest = (data) => {
    return data
  }
}
