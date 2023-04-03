import ApiService from '../network/api-service'
import { BaseApiHandler, APIResult } from '../network/api-types'

import { API_PATH, API_OK } from '../network/api-constants'
import { config } from '@config'
import { COIN_TYPE, GAME_LIST_TYPE } from '@constants'

export class GetCashGames implements BaseApiHandler {
  /**
   * Function to invoke POST API to fetch cash game lobby list
   */
  async invoke(payload): Promise<APIResult> {
    const result = await ApiService.getInstance().post(`${API_PATH.POKER_NEW_SERVER_CASH_GAMES}`, payload, {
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
      Object.values(data).forEach((item:any) => {
        for (const [gameType, table] of Object.entries(item)) {
          const { roomName, joinedUserCount, miniGameTypeId } = table?.[COIN_TYPE.CASH] || {}
          result.list.push({
            ...table?.[COIN_TYPE.CASH] || {},
            coinType: COIN_TYPE.CASH,
            gameId: miniGameTypeId,
            id: roomName + '_' + item.configId,
            listType: GAME_LIST_TYPE.CASH_GAME,
            playersCount: joinedUserCount,
            newGameEngine: true,
          })
        }
      })
    }
    return result
  }

}
