import ApiService from '../network/api-service'
import { APIResult, BaseApiHandler } from '../network/api-types'

import { API_OK, API_PATH } from '../network/api-constants'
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
          const coinType = parseInt(Object.keys(table)[0])
          const { roomName, joinedUserCount, miniGameTypeId } = table?.[coinType] || {}
          result.list.push({
            ...table?.[coinType] || {},
            coinType,
            gameId: miniGameTypeId,
            id: roomName + '_' + item.configId,
            listType: coinType === COIN_TYPE.CASH ? GAME_LIST_TYPE.CASH_GAME : GAME_LIST_TYPE.PRACTICE_GAME,
            playersCount: joinedUserCount,
            newGameEngine: true,
          })
        }
      })
    }
    return result
  }

}
