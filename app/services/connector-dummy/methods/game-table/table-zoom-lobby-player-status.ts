import { DummyRoomHandler } from '../../connector'
import { ZOOM_LOBBY_PLAYER_STATUS } from '../dummy-connector-methods'

async function processPlayerStatus(this: DummyRoomHandler, params) {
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
