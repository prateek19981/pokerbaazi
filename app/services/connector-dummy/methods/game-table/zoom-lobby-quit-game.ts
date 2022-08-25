import { ZOOM_LOBBY_QUIT } from '../dummy-connector-methods'

async function processZoomLobbyQuit(this, params) {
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
