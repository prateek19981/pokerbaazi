import { ZOOM_LOBBY_QUIT } from '../sfs-connector-methods'
import { SfsConnector } from '../../connector'

async function processZoomLobbyQuit(this: SfsConnector, params) {
  this.fireLobbyDataEvent('zoom-lobby-quit-game', params)
}

export default {
  responseHandlers: [
    {
      triggerAction: ZOOM_LOBBY_QUIT,
      processMethod: processZoomLobbyQuit,
    },
  ],
}
