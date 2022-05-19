import { v4 as uuid } from 'uuid'

import { ZOOM_JOIN_GAME_REQUEST, ZOOM_JOIN_TABLE_REQUEST } from '../sfs-connector-methods'
import { SfsConnector } from '../../connector'
import { Logger } from '@baazi-games/rn-services-logger'

async function processJoinTable(this: SfsConnector, response) {
  const result = {
    zoomTable: null,
    error: null,
  }

  result.zoomTable = {
    roomId: response.tableName,
    serverAddress: response.serverAddress,
    uniquePlayerId: response.uniquePlayerId,
    previousTableName: response.previousTableName,
    startingPlayerChips: response.playerChips || 0
  }
  this.fireLobbyDataEvent('zoom-go-to-table', result)
}

async function processJoinZoomGame(this: SfsConnector, response) {
  const result = {
    zoomTable: null,
    errorCode: null,
    message: null,
    isJoinSimilar: response.isJoinSimilar,
    prevUniquePlayerId: response.prevUniquePlayerId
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
      startingPlayerChips: response.playerChips || 0
    }
  } else {
    result.errorCode = response.errorCode
    result.message = response.message
  }

  this.fireLobbyDataEvent('join-zoom-game', result)

  return result

}

async function joinZoomGameRequest(this: SfsConnector, buyInAmount, room, rejoin, uniquePlayerId, isJoinSimilar, prevUniquePlayerId) {
  try {
    const params = {
      buyInAmount: buyInAmount,
      numOfTablesToJoin: 1,
      enableAutoTopup: false,
      id: uniquePlayerId ?? 0,
      rejoin: rejoin ?? false
    }
    const response: any = await this.emitAsync(
      ZOOM_JOIN_GAME_REQUEST,
      params,
      room,
      [
        {
          triggerAction: ZOOM_JOIN_GAME_REQUEST,
          processMethod: (response) => processJoinZoomGame.call(this, { ...response, isJoinSimilar, prevUniquePlayerId }),
        },
      ],
      10000,
    )
    return response[ZOOM_JOIN_GAME_REQUEST]
  } catch (err) {
    Logger.error(err)
    return { success: false }
  }
}

export default {
  requestMethod: joinZoomGameRequest,
  responseHandlers: [
    {
      triggerAction: ZOOM_JOIN_TABLE_REQUEST,
      processMethod: processJoinTable,
    },
  ],
}
