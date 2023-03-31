import ApiService from '../network/api-service'
import { BaseApiHandler, APIResult } from '../network/api-types'

import { API_PATH, API_OK } from '../network/api-constants'
import { config } from '@config'

export class GetTableList implements BaseApiHandler {
  /**
   * Function to invoke GET API to fetch new server game listing
   */
  async invoke(payload): Promise<APIResult> {
    const result = await ApiService.getInstance().post(`${API_PATH.POKER_NEW_SERVER_CASH_TABLE_LISTING}`, payload, {
      baseURL: config.POKER_NEW_GAME_CASH_GAME,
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
      list: [],
    }
    if (Object.values(data).length) {
      Object.values(data).forEach((arr:any) => {
        result.list.push(...arr)
      })
      result.list = result.list.map((item) => {
        const [address] = item.serverAddress.split(';')
        return {
          ...item,
          playersCount: item.joinedUserCount,
          gameId: item.miniGameTypeId,
          listType: item.gameType,
          id: item.roomName + '_' + item.configId,
          serverAddress: address,
          newGameEngine: true,
          maxPlayersCount: item.tableSize,
          currentPlayersCount: item.joinedUserCount,
          uniquePlayerId: item.tableId,
          zoomConfigId: item.configId,
          roomId: item.roomName,
        } })

      result.list.sort((a, b) => {
        let sortOrder = a.currentPlayersCount > b.currentPlayersCount ? -1 : 1
        if (b.currentPlayersCount === b.maxPlayersCount && a.currentPlayersCount !== a.maxPlayersCount) {
          sortOrder = -1
        }
        if (a.currentPlayersCount === a.maxPlayersCount && b.currentPlayersCount !== b.maxPlayersCount) {
          sortOrder = 1
        }
        if (a.currentPlayersCount === 0) {
          sortOrder = 1
        }
        if (b.currentPlayersCount === 0) {
          sortOrder = -1
        }
        return sortOrder
      })
    }
    return result
  }

}
