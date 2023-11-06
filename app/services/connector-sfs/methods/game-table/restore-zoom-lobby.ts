import { LOBBY_EVENT } from '../sfs-connector-methods'
import { SfsConnector } from '@services'

function processRestoreZoomLobby(this: SfsConnector, params) {
  this.emit('restore-zoom-lobby', params)
}

export default {
  responseHandlers: [
    {
      triggerAction: LOBBY_EVENT.RESTORE_ZOOM_LOBBY,
      processMethod: processRestoreZoomLobby,
    },
  ],
}
