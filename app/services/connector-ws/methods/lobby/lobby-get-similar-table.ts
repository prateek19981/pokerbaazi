import { LobbyConnector } from '../../connector'
import { hash } from '@utils'

async function getSimilarTable(this: LobbyConnector, tableInfo: any) {
  const session = this.getSession()

  const request = {
    type: 'SimilarTablesRequest',
    classObj: {
      gameType: tableInfo.gameType,
      lobbyId: tableInfo.lobbyId,
      ofcTable: false,
      sessionId: session.SESSION_ID,
      tableId: tableInfo.roomId,
      userId: session.USER_ID,
    },
  }

  const response = await this._socket.emitAsync('request', request)

  const table = response.classObj.tableDetailsObj

  return {
    ...table,
    id: 'table-' + hash(`${table.roomId}-${table.tournamentId}-${table.serverId}-${table.lobbyId}`),
    roomId: table.id,
    tournamentId: table.tournamentId,
    serverId: +table.serverId,
    lobbyId: table.lobbyId,
    gameType: table.gameType,
  }
}

export default {
  requestMethod: getSimilarTable,
}
