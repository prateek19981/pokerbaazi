import { config } from '@config'

import { BaseApiHandler, DefaultResult } from '../network/api-types'
import ApiService from '../network/api-service'
import { API_PATH, API_OK } from '../network/api-constants'

export class PutUpdateFirebaseDeviceToken implements BaseApiHandler {
  async invoke(params): Promise<DefaultResult> {
    const result = await ApiService.getInstance().put(
      API_PATH.UPDATE_FIREBASE_DEVICE_TOKEN,
      params,
      { baseURL: config.AUTH_URL }
    )

    const { data = {}, kind = '' } = result
    if (kind === API_OK) {
      return { kind, msg: data }
    } else {
      throw new Error(result)
    }
  }

}
