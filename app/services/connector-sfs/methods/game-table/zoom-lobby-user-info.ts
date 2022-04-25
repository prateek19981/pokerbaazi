import { ZOOM_LOBBY_USER_INFO } from '../sfs-connector-methods'
import { SfsConnector } from '../../connector'

async function processZoomLobbyUserInfo(this: SfsConnector, params) {
  if (params.userTablesInfo && params.userTablesInfo.length > 0) {
    const { miniGameTypeId, zoomConfigId } = params
    params.userTablesInfo.forEach((info) => {
      if (info.previousStatus === 'Disconnected' && info.tableInfo) {
        // Open table
        const data = {
          ...info.tableInfo,
          uniquePlayerId: info.uniquePlayerId,
          startingPlayerChips: parseFloat(info.chipBalance),
          miniGameTypeId,
          zoomConfigId,
        }
        this.fireLobbyDataEvent('zoom-go-to-table', data)
      } else {
        // Open dummy table
        const data = {
          uniquePlayerId: info.uniquePlayerId,
          playerChips: parseFloat(info.chipBalance),
          miniGameTypeId,
          zoomConfigId,
          isSitoutDummyTable: true,
          isSuccess: true
        }
        this.fireLobbyDataEvent('join-zoom-game', data)
      }
    })
  }
}

export default {
  responseHandlers: [
    {
      triggerAction: ZOOM_LOBBY_USER_INFO,
      processMethod: processZoomLobbyUserInfo,
    },
  ],
}
