import ApiService from '../network/api-service'
import { BaseApiHandler, APIResult } from '../network/api-types'

import { API_PATH, API_OK } from '../network/api-constants'
import { config } from '@config'

export class GetUserJoinedRoomsOld implements BaseApiHandler {
  /**
   * Function to invoke GET API to fetch user joined rooms
   */
  async invoke(): Promise<APIResult> {
    const result = await ApiService.getInstance().get(API_PATH.POKER_GAME_JOINED_ROOMS, {
      baseURL: config.POKER_GAME_LOBBY_BASE_URL,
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
