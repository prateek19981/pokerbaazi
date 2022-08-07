import ApiService from '../network/api-service'
import { BaseApiHandler, DefaultResult } from '../network/api-types'

import { API_OK } from '../network/api-constants'
import { config } from '@config'

export class GetAppRemotePokerSchoolConfig implements BaseApiHandler {
  /**
   * Function to invoke GET API to fetch app config
   */
  async invoke(): Promise<DefaultResult> {
    const result = await ApiService.getInstance().get(`${config.APP_REMOTE_POKER_SCHOOL_INTRO_CONFIG.configFileName}`, {
      baseURL: config.APP_REMOTE_POKER_SCHOOL_INTRO_CONFIG.baseUrl,
      transformRequest: this.transformRequest,
      extras: {
        timeout: config.APP_REMOTE_POKER_SCHOOL_INTRO_CONFIG.timeout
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
