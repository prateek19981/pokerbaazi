import ApiService from '../network/api-service'
import { BaseApiHandler, DefaultResult } from '../network/api-types'

import { API_OK } from '../network/api-constants'
import { config } from '@config'
import { Device } from '@baazi-games/rn-utils-device'
import { Logger } from '@services'

export class GetAppStaticConfig implements BaseApiHandler {
  /**
   * Function to invoke GET API to fetch app config
   */
  async invoke(segmentKey): Promise<DefaultResult> {
    const currDate = Date.now()
    const staticConfigFileName = Device.isRelease ? config.APP_STATIC_CONFIG.configFileName : config.APP_STATIC_CONFIG.stagingConfigFileName
    Logger.info('GetAppStaticConfig', JSON.stringify({
      baseUrl: config.APP_STATIC_CONFIG.baseUrl + segmentKey,
      fileName: staticConfigFileName,
      currDate
    }, null, 2))
    const result = await ApiService.getInstance().get(`${staticConfigFileName}?dt=${currDate}`, {
      baseURL: config.APP_STATIC_CONFIG.baseUrl + segmentKey,
      transformRequest: this.transformRequest,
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

  transformRequest = (data, headers) => {
    // No need to pass authorization headers app static config fetch api
    headers.common.Authorization && delete headers.common.Authorization
    headers.Authorization && delete headers.Authorization
    headers['Cache-Control'] = 'no-cache'
    return data
  }
}
