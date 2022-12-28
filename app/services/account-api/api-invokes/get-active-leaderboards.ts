import ApiService from '../network/api-service'
import {
  BaseApiHandler,
  DefaultResult,
} from '../network/api-types'

import { API_PATH } from '../network/api-constants'
import { getQueryString } from '@utils'

export class GetActiveLeaderboards implements BaseApiHandler {
  /**
   * Function to invoke PUT API to change the password status
   * @param data
   */
  async invoke(payload): Promise<DefaultResult> {
    const queryParams = getQueryString(payload)
    const result = await ApiService.getInstance().get(`${API_PATH.ACTIVE_LEADERBOARDS}?${queryParams}`, {
      transformResponse: this.transformResponse,
    })
    const { data = {}, kind = '' } = result
    return { kind, msg: data }
  }

  transformResponse = ({ response }) => {
    const { data } = response

    const result = {}

    if (data) {
      for (const a of data) {
        const { game_type: gameType, big_blind: bigBlind } = a
        for (const bb of bigBlind) {
          result[`${gameType}_${bb}`] = true
        }
      }
    }

    return {
      result
    }
  }
}
