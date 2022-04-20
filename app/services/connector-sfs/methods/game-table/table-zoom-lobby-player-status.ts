import { RoomHandler } from '../../connector'
import { ZOOM_LOBBY_PLAYER_STATUS } from '../sfs-connector-methods'

async function processPlayerStatus(this: RoomHandler, params) {
  this.emit('zoom-lobby-player-status', params)
}

export default {
  responseHandlers: [
    {
      triggerAction: ZOOM_LOBBY_PLAYER_STATUS,
      processMethod: processPlayerStatus,
    },
  ],
}
