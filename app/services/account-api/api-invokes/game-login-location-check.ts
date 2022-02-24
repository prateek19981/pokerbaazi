import ApiService from '../network/api-service'
import { BaseApiHandler, DefaultResult } from '../network/api-types'

import { API_PATH, API_SUCCESS } from '../network/api-constants'
import { config } from '@config'
import { getGameLoginLocationCheckParams } from '@utils'

export class GameLoginLocationCheck implements BaseApiHandler {
  /**
   * Function to invoke GET API to fetch game token
   * @param payload
   */
  async invoke(loginRefNo): Promise<DefaultResult> {
    console.log('baseURL', config.AUTH_LOCATION_CHECK_URL)
    console.log('apiPath', API_PATH.LOCATION_CHECK)
    console.log('loginRefNo', loginRefNo)
    const params = await getGameLoginLocationCheckParams(loginRefNo)
    const response = await ApiService.getInstance().post(
      `${API_PATH.LOCATION_CHECK}`,
      params,
      {
        baseURL: config.AUTH_LOCATION_CHECK_URL,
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
