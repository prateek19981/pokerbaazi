import { ZOOM_JOIN_GAME_REQUEST, ZOOM_JOIN_TABLE_REQUEST } from '../sfs-connector-methods'
import { SfsConnector } from '../../connector'
import { v4 as uuid } from 'uuid'

async function processJoinTable(this: SfsConnector, params) {
  const result = {
    zoomTable: null,
    error: null,
  }
  result.zoomTable = params
  this.fireLobbyDataEvent('zoom-go-to-table', result)
}

async function processJoinZoomGame(this: SfsConnector, params) {
  const result = {
    zoomTable: null,
    errorCode: null,
    message: null
  }
  if (params.isSuccess) {
    result.zoomTable = {
      roomId: String(params.uniquePlayerId),
      serverAddress: '',
      newGameEngine: true,
      gameId: params.miniGameTypeId,
      id: params.uniquePlayerId + uuid(),
      lobbyId: 11,
      uniquePlayerId: params.uniquePlayerId,
      zoomConfigId: params.zoomConfigId,
      isZoom: true,
      isDummy: true,
      startingPlayerChips: params.playerChips || 0
    }
  } else {
    result.errorCode = params.errorCode
    result.message = params.message
  }

  this.fireLobbyDataEvent('join-zoom-game', result)

  return result

}

async function joinZoomGameRequest(this: SfsConnector, buyInAmount, room, rejoin, refId) {
  try {
    const params = {
      buyInAmount: buyInAmount,
      numOfTablesToJoin: 1,
      enableAutoTopup: false,
      id: refId ?? 0,
      rejoin: rejoin ?? false
    }
    const response: any = await this.emitAsync(
      ZOOM_JOIN_GAME_REQUEST,
      params,
      [
        {
          triggerAction: ZOOM_JOIN_GAME_REQUEST,
          processMethod: processJoinZoomGame,
        },
      ],
      10000,
      room
    )
    return response[ZOOM_JOIN_GAME_REQUEST]
  } catch (err) {
    console.error(err)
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
