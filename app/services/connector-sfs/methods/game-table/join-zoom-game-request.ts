import * as SFS2X from 'sfs2x-api'
import { ZOOM_JOIN_GAME_REQUEST, ZOOM_JOIN_TABLE_REQUEST } from '../sfs-connector-methods'
import { SfsConnector } from '../../connector'

async function joinZoomGameRequest(this: SfsConnector, buyinAmount, room, rejoin, refId) {
  try {
    const roomObject = this.sfs.getRoomByName(room)
    const data = new SFS2X.SFSObject()
    const params = JSON.stringify({
      buyInAmount: buyinAmount,
      numOfTablesToJoin: 0,
      enableAutoTopup: false,
      id: refId ?? 0,
      rejoin: rejoin ?? false
    })

    data.putUtfString('data', params)
    this.sfs.send(new SFS2X.ExtensionRequest(ZOOM_JOIN_GAME_REQUEST, data, roomObject))
  } catch (err) {
    console.error(err)
  }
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
