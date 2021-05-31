import ApiService from '../network/api-service'
import { BaseApiHandler, DefaultResult } from '../network/api-types'

import { API_PATH, API_OK } from '../network/api-constants'
import { getQueryString } from '@utils'
import { config } from '@config'

export class GetAppSpecialSeries implements BaseApiHandler {
  /**
   * Function to invoke GET API to fetch app special series
   */
  async invoke(apiConfigKey): Promise<DefaultResult> {
    const result = await ApiService.getInstance().get(`${config[apiConfigKey].seriesFileName}`, {
      baseURL: config[apiConfigKey].baseUrl,
      transformRequest: this.transformRequest,
      extras: {
        timeout: config[apiConfigKey].timeout
      }
    })

    const { data = {}, kind = '' } = result

    if (kind === API_OK) {
      return { kind, msg: data }
    } else {
      throw new Error(result)
    }
  }

  transformRequest = (data, headers) => {
    // No need to pass authorization headers app config fetch api
    headers.common.Authorization && delete headers.common.Authorization
    headers.Authorization && delete headers.Authorization
    headers['Cache-Control'] = 'no-cache'
    return data
  }
}
