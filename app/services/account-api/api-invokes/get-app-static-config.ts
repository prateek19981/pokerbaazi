import ApiService from '../network/api-service'
import { BaseApiHandler, DefaultResult } from '../network/api-types'

import { API_OK } from '../network/api-constants'
import { config } from '@config'
import { Device } from '@baazi-games/rn-utils-device'

export class GetAppStaticConfig implements BaseApiHandler {
  /**
   * Function to invoke GET API to fetch app config
   */
  async invoke(): Promise<DefaultResult> {
    const staticConfig = Device.isStaging ? config.APP_STATIC_CONFIG_STAGING : config.APP_STATIC_CONFIG
    const result = await ApiService.getInstance().get(`${staticConfig.configFileName}?dt=${Date.now()}`, {
      baseURL: staticConfig.baseUrl,
      extras: {
        timeout: staticConfig.timeout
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
