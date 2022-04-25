import { ZOOM_LOBBY_USER_INFO } from '../sfs-connector-methods'
import { SfsConnector } from '../../connector'

async function processZoomLobbyUserInfo(this: SfsConnector, params) {
  if (params.userTablesInfo && params.userTablesInfo.length > 0) {
    const { miniGameTypeId, zoomConfigId } = params

    // const ss = {
    //   roomId: String(params.uniquePlayerId),
    //   serverAddress: '',
    //   newGameEngine: true,
    //   gameId: params.miniGameTypeId,
    //   id: params.uniquePlayerId + uuid(),
    //   lobbyId: 11,
    //   uniquePlayerId: params.uniquePlayerId,
    //   zoomConfigId: params.zoomConfigId,
    //   isZoom: true,
    //   isDummy: true,
    //   startingPlayerChips: params.playerChips || 0
    // }

    params.userTablesInfo.forEach((info) => {
      const data = {
        uniquePlayerId: info.uniquePlayerId,
        startingPlayerChips: parseFloat(info.chipBalance),
        playerChips: parseFloat(info.chipBalance),
        isSitoutDummyTable: !info.tableInfo,
        isSuccess: !info.tableInfo,
        lobbyId: 11,
        isZoom: true,
        id: String(info.uniquePlayerId),
        roomId: info.tableInfo?.tableName || String(info.uniquePlayerId),
        serverAddress: info.tableInfo?.serverAddress || '',
        newGameEngine: true,
        gameId: miniGameTypeId,
        zoomConfigId,
        isDummy: !info.tableInfo,
      }
      if (info.tableInfo) {
        this.fireLobbyDataEvent('zoom-go-to-table', data)
      } else {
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
