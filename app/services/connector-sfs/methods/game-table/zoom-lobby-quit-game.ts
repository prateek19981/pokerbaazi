import { ZOOM_LOBBY_EVENT } from '../sfs-connector-methods'
import { RoomHandler, SfsConnector } from '../../connector'

async function quitLobby(this: RoomHandler, uniquePlayerId, roomName:string) {
  const roomObject = this.sfs.getRoomByName(roomName)
  this.sendExtensionRequest(ZOOM_LOBBY_EVENT.QUIT_GAME, { id: uniquePlayerId }, roomObject)
}
async function processZoomLobbyQuit(this: SfsConnector, params) {
  this.fireLobbyDataEvent('zoom-lobby-quit-game', params)
}

export default {
  requestMethod: quitLobby,
  responseHandlers: [
    {
      triggerAction: ZOOM_LOBBY_EVENT.QUIT_GAME,
      processMethod: processZoomLobbyQuit,
    },
  ],
}
