import { ZOOM_JOIN_GAME_REQUEST, ZOOM_JOIN_TABLE_REQUEST } from '../sfs-connector-methods'
import { SfsConnector } from '../../connector'
import { v4 as uuid } from 'uuid'

async function joinZoomGameRequest(this: SfsConnector, buyInAmount, room, rejoin, refId) {
  const roomObject = this.sfs.getRoomByName(room)
  const params = {
    buyInAmount: buyInAmount,
    numOfTablesToJoin: 0,
    enableAutoTopup: false,
    id: refId ?? 0,
    rejoin: rejoin ?? false
  }
  this.sendExtensionRequest(ZOOM_JOIN_GAME_REQUEST, params, roomObject)
}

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
    error: null,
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
    result.error = params.errorCode
  }

  this.fireLobbyDataEvent('join-zoom-game', result)

}

export default {
  requestMethod: joinZoomGameRequest,
  responseHandlers: [
    {
      triggerAction: ZOOM_JOIN_TABLE_REQUEST,
      processMethod: processJoinTable,
    },
    {
      triggerAction: ZOOM_JOIN_GAME_REQUEST,
      processMethod: processJoinZoomGame,
    },
  ],
}
