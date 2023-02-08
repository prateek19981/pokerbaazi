import { v4 as uuid } from 'uuid'

import { Logger } from '@baazi-games/rn-services-logger'
import { SfsConnector } from '../../connector'

import { ZOOM_LOBBY_USER_INFO } from '../sfs-connector-methods'

async function processZoomLobbyUserInfo(this: SfsConnector, params) {
  Logger.log('processZoomLobbyUserInfo', params)
  if (params.userTablesInfo && params.userTablesInfo.length > 0) {
    const { miniGameTypeId, zoomConfigId, numberOfSeats } = params
    const result = {
      zoomTable: null,
      error: null,
    }

    if (zoomConfigId) this.closeExtraTables(zoomConfigId, params.userTablesInfo)

    params.userTablesInfo.forEach((info) => {
      result.zoomTable = {
        uniquePlayerId: info.uniquePlayerId,
        startingPlayerChips: parseFloat(info.chipBalance),
        isSitOutDummyTable: !info.tableInfo,
        isSuccess: !info.tableInfo,
        lobbyId: 11,
        isZoom: true,
        id: String(info.uniquePlayerId) + uuid(),
        roomId: info.tableInfo?.tableName || String(info.uniquePlayerId),
        serverAddress: info.tableInfo?.serverAddress || '',
        newGameEngine: true,
        gameId: miniGameTypeId,
        zoomConfigId,
        isDummy: !info.tableInfo,
        numberOfSeats
      }

      if (info.tableInfo) {
        this.fireLobbyDataEvent('zoom-go-to-table', result)
      } else {
        this.fireLobbyDataEvent('join-zoom-game', result)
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
