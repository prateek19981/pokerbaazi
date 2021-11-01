import * as SFS2X from 'sfs2x-api'
import { LOBBY_DETAILS_REQUEST } from '../sfs-connector-methods'
import { RoomHandler } from '../../connector'

async function getLobbyDetails(this:RoomHandler, lobbyId) {
  try {
    const data = new SFS2X.SFSObject()
    const params = JSON.stringify({
      lobbyId,
    })
    data.putUtfString('data', params)
    this.sfs.send(new SFS2X.ExtensionRequest(LOBBY_DETAILS_REQUEST, data))
  } catch (err) {
    console.error(err)
  }
}

async function processLobbyDetails(this:RoomHandler, params) {
  this.emit('zoom-games', [...params.mainLobbyZoomSharedData['11']['1']])
}

export default {
  requestMethod: getLobbyDetails,
  responseHandler: [{
    triggerAction: LOBBY_DETAILS_REQUEST,
    processMethod: processLobbyDetails
  }]
}
