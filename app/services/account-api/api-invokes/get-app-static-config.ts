import ApiService from '../network/api-service'
import { BaseApiHandler, DefaultResult } from '../network/api-types'

import { API_OK } from '../network/api-constants'
import { config } from '@config'

export class GetAppStaticConfig implements BaseApiHandler {
  /**
   * Function to invoke GET API to fetch app config
   */
  async invoke(): Promise<DefaultResult> {
    const result = await ApiService.getInstance().get(`${config.APP_STATIC_CONFIG.configFileName}?dt=${Date.now()}`, {
      baseURL: config.APP_STATIC_CONFIG.baseUrl,
      extras: {
        timeout: config.APP_STATIC_CONFIG.timeout
      }
    })

    const { data = {}, kind = '' } = result

    if (kind === API_OK) {
      return { kind, msg: data }
    } else {
      throw new Error(result)
    }
  }
}
