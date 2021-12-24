import ApiService from '../network/api-service'
import { BaseApiHandler, DefaultResult } from '../network/api-types'

import { API_PATH } from '../network/api-constants'
import { config } from '@config'
import { getSignInParams } from '@utils'

export class GameLogin implements BaseApiHandler {
  /**
   * Function to invoke GET API to fetch game token
   * @param payload
   */
  async invoke(params): Promise<DefaultResult> {

    const signInParams = await getSignInParams()
    const payload = { ...params, ...signInParams }

    const response = await ApiService.getInstance().post(
      `${API_PATH.GET_LOGIN_TOKEN}`,
      payload,
      {
        baseURL: config.API_BASE_URL,
        transformResponse: this.transformResponse,
        transformRequest: this.transformRequest,
      },
    )
    return { kind: response.kind, msg: response.data }
  }

  transformResponse = (res) => {
    if (res.status === 'success' && res.response) {
      return res.response[0]
    }
    return res
  }

  transformRequest = (data, headers) => {
    // No need to pass authorization header in game token api
    headers.common.Authorization && delete headers.common.Authorization
    headers.Authorization && delete headers.Authorization
    return data
  }
}
