import * as SFS2X from 'sfs2x-api'
import { LOBBY_DETAILS_REQUEST } from '../sfs-connector-methods'
import { SfsConnector } from '../../connector'

async function getLobbyDetails(this: SfsConnector, lobbyId) {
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

async function processLobbyDetails(this: SfsConnector, params) {
  const zoomData = params.mainLobbyZoomSharedData['11']
  let zoomList = []
  for (const id in zoomData) {
    zoomList = [...zoomList, ...zoomData[id]]
  }
  const data = {
    list: zoomList,
    serverAddress: params.mainLobbyZoomSharedData['11']['1'][0].serverAddress,
  }

  this.fireDataEvent('zoom-games', data)
}

export default {
  requestMethod: getLobbyDetails,
  responseHandlers: [
    {
      triggerAction: LOBBY_DETAILS_REQUEST,
      processMethod: processLobbyDetails,
    },
  ],
}
