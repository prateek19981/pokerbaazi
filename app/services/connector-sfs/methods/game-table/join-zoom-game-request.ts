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
  this.fireLobbyDataEvent('zoom-go-to-table', params)
}

async function processJoinZoomGame(this: SfsConnector, params) {
  this.fireLobbyDataEvent('join-zoom-game', params)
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
