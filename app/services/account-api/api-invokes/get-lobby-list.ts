import ApiService from '../network/api-service'
import { BaseApiHandler, APIResult } from '../network/api-types'

import { API_PATH, API_OK } from '../network/api-constants'
import { config } from '@config'

export class GetZoomLobbyList implements BaseApiHandler {
  /**
   * Function to invoke GET API to fetch zoom game listing
   */
  async invoke(): Promise<APIResult> {
    const result = await ApiService.getInstance().get(`${API_PATH.POKER_GAME_LISTING}`, {
      baseURL: config.POKER_GAME_LOBBY_BASE_URL,
      transformResponse: this.transformResponse,
      extras: { timeout: 2500 }
    })
    const { data = {}, kind = '' } = result

    if (kind === API_OK) {
      return { kind, msg: data }
    } else {
      throw new Error(result)
    }
  }

  transformResponse = ({ data }) => {
    const result = {
      zoomList: [],
      onlinePlayers: 0
    }

    if (data) {
      const zoomData = data?.mainLobbyZoomSharedData['11'] || {}
      for (const id in zoomData) {
        result.zoomList.push(...zoomData[id])
      }

      result.onlinePlayers = result.zoomList.reduce((count, zoomGame) => count + zoomGame.joinedUserCount, 0)
    }
    return result
  }

}
