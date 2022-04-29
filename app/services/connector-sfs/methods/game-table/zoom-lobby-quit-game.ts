import { ZOOM_LOBBY_QUIT } from '../sfs-connector-methods'
import { RoomHandler, SfsConnector } from '../../connector'

async function quitLobby(this: RoomHandler, uniquePlayerId, roomName:string) {
  const roomObject = this.sfs.getRoomByName(roomName)
  this.sendExtensionRequest(ZOOM_LOBBY_QUIT, { id: uniquePlayerId }, roomObject)
}
async function processZoomLobbyQuit(this: SfsConnector, params) {
  this.fireLobbyDataEvent('zoom-lobby-quit-game', params)
}

export default {
  requestMethod: quitLobby,
  responseHandlers: [
    {
      triggerAction: ZOOM_LOBBY_QUIT,
      processMethod: processZoomLobbyQuit,
    },
  ],
}
