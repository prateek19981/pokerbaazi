import ApiService from '../network/api-service'
import { BaseApiHandler, DefaultResult } from '../network/api-types'

import { API_OK } from '../network/api-constants'
import { config } from '@config'
import { Device } from '@baazi-games/rn-utils-device'

export class GetAppStaticConfig implements BaseApiHandler {
  /**
   * Function to invoke GET API to fetch app config
   */
  async invoke(baseUrl): Promise<DefaultResult> {
    const staticConfigFileName = Device.isRelease ? config.APP_STATIC_CONFIG.configFileName : config.APP_STATIC_CONFIG.stagingConfigFileName
    console.log('GetAppStaticConfig', JSON.stringify({
      baseUrl,
      fileName: staticConfigFileName
    }, null, 2))
    const result = await ApiService.getInstance().get(`${staticConfigFileName}?dt=${Date.now()}`, {
      baseURL: baseUrl,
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
