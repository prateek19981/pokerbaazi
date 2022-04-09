import ApiService from '../network/api-service'
import { BaseApiHandler } from '../network/api-types'

import { API_OK } from '../network/api-constants'
import { config } from '@config'

export class GetRemoteAssetsConfig implements BaseApiHandler {
  /**
   * Function to invoke GET API to fetch app maintenance status
   */
  async invoke() {
    const result = await ApiService.getInstance().get(`${config.APP_REMOTE_ASSETS_CONFIG.configFileName}?V=${Date.now()}`,
      {
        baseURL: config.APP_REMOTE_ASSETS_CONFIG.baseUrl,
        extras: { timeout: config.APP_REMOTE_ASSETS_CONFIG.timeout }
      })
    const { data = {}, kind = '' } = result

    if (kind === API_OK) {
      return { kind, msg: data }
    } else {
      throw new Error(result)
    }
  }
}
