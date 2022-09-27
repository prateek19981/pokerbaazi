import ApiService from '../network/api-service'
import { BaseApiHandler, APIResult } from '../network/api-types'

import { API_PATH, API_OK } from '../network/api-constants'
import { config } from '@config'

export class GetUserJoinedRooms implements BaseApiHandler {
  /**
   * Function to invoke GET API to fetch user joined rooms
   */
  async invoke(payload): Promise<APIResult> {
    const result = await ApiService.getInstance().post(API_PATH.POKER_GAME_JOINED_ROOMS, payload, {
      baseURL: config.POKER_NEW_GAME_BASE_URL,
      extras: {
        timeout: config.APP_REMOTE_CONFIG.timeout
      }
    })

    const { data = {}, kind = '' } = result
    if (kind === API_OK) {
      return { kind, msg: data.data }
    } else {
      throw new Error(result)
    }
  }
}
