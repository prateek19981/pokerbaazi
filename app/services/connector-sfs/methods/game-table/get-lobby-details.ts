import { LOBBY_DETAILS_REQUEST } from '../sfs-connector-methods'
import { SfsConnector } from '../../connector'

async function getLobbyDetails(this: SfsConnector, lobbyId) {
  const params = { lobbyId }
  this.sendExtensionRequest(LOBBY_DETAILS_REQUEST, params)
}

async function processLobbyDetails(this: SfsConnector, params) {
  const zoomData = params.mainLobbyZoomSharedData['11']
  let flashList = []
  for (const id in zoomData) {
    flashList = [...flashList, ...zoomData[id]]
  }
  const data = {
    list: flashList,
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
