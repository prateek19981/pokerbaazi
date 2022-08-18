import { v4 as uuid } from 'uuid'

import { LOBBY_JOIN_GAME_TABLE, LOBBY_JOIN_GAME } from '../sfs-connector-methods'
import { SfsConnector } from '../../connector'
import { Logger } from '@baazi-games/rn-services-logger'

async function processJoinTable(this: SfsConnector, response) {
  try {
    if (response.tablesToJoin.length) {
      response.tablesToJoin.forEach(table => {
        const result = {
          zoomTable: null,
          error: null,
        }
        const uniquePlayerId = Date.now()

        result.zoomTable = {
          uniquePlayerId: table.uniquePlayerId || uniquePlayerId,
          startingPlayerChips: parseFloat('0'),
          isSitOutDummyTable: false,
          isSuccess: true,
          lobbyId: 12,
          isZoom: false,
          id: String(uniquePlayerId) + uuid(),
          roomId: table.tableName,
          serverAddress: table.serverAddress || '',
          newGameEngine: true,
          gameId: table.miniGameTypeId || 1,
          zoomConfigId: 30000,
          isDummy: false,
        }
        this.fireLobbyDataEvent('zoom-go-to-table', result)
      })

    }
  } catch (e) {
    console.error(e, 'Join Game Request')
  }

}

async function processJoinGame(this: SfsConnector, response) {
  const result = {
    zoomTable: null,
    errorCode: null,
    message: null,
    isJoinSimilar: response.isJoinSimilar,
    prevUniquePlayerId: response.prevUniquePlayerId,
  }
  if (response.isSuccess) {
    result.zoomTable = {
      roomId: String(response.uniquePlayerId),
      serverAddress: '',
      newGameEngine: true,
      gameId: response.miniGameTypeId,
      id: response.uniquePlayerId + uuid(),
      lobbyId: 11,
      uniquePlayerId: response.uniquePlayerId,
      zoomConfigId: response.zoomConfigId,
      isZoom: true,
      isDummy: true,
      startingPlayerChips: response.playerChips || 0,
    }
  } else {
    result.errorCode = response.errorCode
    result.message = response.message
  }

  // this.fireLobbyDataEvent('join-zoom-game', result)

  return result
}
interface JoinGameRequestParams {
  buyInAmount: number
  configId: number
  gameType: 'Allinfold' | 'Cash' | 'Tournament'
  roomName: string
}
async function joinGameRequest(this: SfsConnector, params: JoinGameRequestParams) {
  try {
    const data = {
      buyInAmount: params.buyInAmount,
      configId: params.configId,
      gameType: params.gameType,
    }
    const response: any = await this.emitAsync(
      LOBBY_JOIN_GAME,
      data,
      params.roomName,
      [
        {
          triggerAction: LOBBY_JOIN_GAME,
          processMethod: (response) =>
            processJoinGame.call(this, {
              ...response,
            }),
        },
      ],
      10000,
    )
    console.log(response[LOBBY_JOIN_GAME], 'JOIN GAME')
    return response[LOBBY_JOIN_GAME]
  } catch (err) {
    Logger.error(err)
    return { success: false }
  }
}

export default {
  requestMethod: joinGameRequest,
  responseHandlers: [
    {
      triggerAction: LOBBY_JOIN_GAME_TABLE,
      processMethod: processJoinTable,
    },
  ],
}
