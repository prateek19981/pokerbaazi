import { RESTORE_ZOOM_LOBBY } from '../sfs-connector-methods'
import { SfsConnector } from '@services'

function processRestoreZoomLobby(this: SfsConnector, params) {
  this.emit('restore-zoom-lobby', params)
}

export default {
  responseHandlers: [
    {
      triggerAction: RESTORE_ZOOM_LOBBY,
      processMethod: processRestoreZoomLobby,
    },
  ],
}
