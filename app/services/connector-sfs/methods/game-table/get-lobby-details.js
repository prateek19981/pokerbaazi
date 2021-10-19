import * as SFS2X from 'sfs2x-api'
import { LOBBY_DETAILS_REQUEST } from '../sfs-connector-methods'

async function getLobbyDetails(lobbyId) {
  try {
    const data = new SFS2X.SFSObject()
    const params = JSON.stringify({
      lobbyId,
    })
    data.putUtfString('data', params)
    this.sfs[this.sfs["currentServerAddress"]].send(new SFS2X.ExtensionRequest(LOBBY_DETAILS_REQUEST, data))
    return true
  } catch (err) {
    console.error(err)
  }
}

async function processLobbyDetails(params) {
  console.log(params, 'lobby details params')
  return [...params.mainLobbyZoomSharedData['11']['1']]
}

export default {
  triggerMethod: getLobbyDetails,
  processMethod: processLobbyDetails
}
