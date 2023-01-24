import ApiService from '../network/api-service'
import { BaseApiHandler } from '../network/api-types'

import { API_OK, API_PATH } from '../network/api-constants'
import { config } from '@config'
import { Device } from '@baazi-games/rn-utils-device'

export class GetRemoteAssetsConfig implements BaseApiHandler {
  /**
   * Function to invoke GET API to fetch app maintenance status
   */
  async invoke() {
    const REMOTE_ASSETS_BASE_URL = Device.isRelease ? config.REMOTE_ASSETS_URL : config.REMOTE_ASSETS_URL_STAGING

    const result = await ApiService.getInstance().get(`${API_PATH.APP_ASSETS_CONFIG}?V=${Date.now()}`,
      {
        baseURL: REMOTE_ASSETS_BASE_URL,
      })
    const { data = {}, kind = '' } = result

    if (kind === API_OK) {
      return { kind, msg: data }
    } else {
      throw new Error(result)
    }
  }
}
