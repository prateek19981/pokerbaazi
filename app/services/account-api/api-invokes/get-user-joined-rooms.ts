import ApiService from '../network/api-service'
import { BaseApiHandler, APIResult } from '../network/api-types'

import { API_PATH, API_OK } from '../network/api-constants'
import { config } from '@config'

export class GetUserJoinedRooms implements BaseApiHandler {
  /**
   * Function to invoke GET API to fetch zoom game listing
   */
  async invoke(): Promise<APIResult> {
    console.log("WORKIGN?")
    const result = await ApiService.getInstance().get(`${API_PATH.JOINED_ROOMS}`, {
      baseURL: 'https://nxtgenapiqa.alphabetabox.com/zm',
      extras: {
        timeout: config.APP_REMOTE_CONFIG.timeout
      }
    })
    console.log("WORKIGN?", result)

    const { data = {}, kind = '' } = result
    if (kind === API_OK) {
      return { kind, msg: data }
    } else {
      throw new Error(result)
    }
  }
}
