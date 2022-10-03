import ApiService from '../network/api-service'
import { BaseApiHandler, APIResult } from '../network/api-types'

import { API_PATH, API_OK } from '../network/api-constants'
import { config } from '@config'

export class GetLobbyList implements BaseApiHandler {
  /**
   * Function to invoke GET API to fetch new server game listing
   */
  async invoke(payload): Promise<APIResult> {
    const result = await ApiService.getInstance().post(`${API_PATH.POKER_NEW_SERVER_LOBBY_LISTING}`, payload, {
      baseURL: config.POKER_NEW_GAME_BASE_URL,
      transformResponse: this.transformResponse,
      extras: { timeout: 10000 }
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
      list: [],
      onlinePlayers: 0
    }
    if (Object.values(data).length) {
      Object.values(data).forEach((arr:any) => {
        result.list.push(...arr)
      })
    }
    return result
  }

}
