import ApiService from '../network/api-service'
import { BaseApiHandler, DefaultResult } from '../network/api-types'

import { API_PATH, API_SUCCESS } from '../network/api-constants'
import { config } from '@config'
import { getGameLoginParams } from '@utils'

export class GameLogin implements BaseApiHandler {
  /**
   * Function to invoke GET API to fetch game token
   * @param payload
   */
  async invoke(): Promise<DefaultResult> {
    console.log('baseURL', config.AUTH_URL)
    console.log('apiPath', API_PATH.GET_LOGIN_TOKEN)
    const gameLoginParams = await getGameLoginParams()
    const response = await ApiService.getInstance().post(
      `${API_PATH.GET_LOGIN_TOKEN}`,
      gameLoginParams,
      {
        baseURL: config.AUTH_URL,
        transformResponse: this.transformResponse,
        transformRequest: this.transformRequest,
      },
    )
    return { kind: response.kind, msg: response.data }
  }

  transformResponse = (res) => {
    console.log('res', res)
    if (res.status === API_SUCCESS && res.data?.code === 200 && res.data?.response) {
      console.log('res.response', res.data?.response)
      return res.data?.response
    }
    return res
  }

  transformRequest = (data, headers) => {
    return data
  }
}
