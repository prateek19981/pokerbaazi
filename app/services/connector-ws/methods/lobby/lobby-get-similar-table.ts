import { LobbyConnector } from '../../connector'
// import { hash } from '@utils'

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

  return table
    ? {
      ...table,
      // id: 'table-' + hash(`${table.id}-${table.tournamentId}-${table.serverId}-${table.lobbyId}`),
      id: table.id + '',
      roomId: table.id,
      tournamentId: table.tournamentId,
      serverId: +table.serverId,
      lobbyId: table.lobbyId,
      gameType: table.gameType,
      serverURL: table.serverURL,
    }
    : null
}

export default {
  requestMethod: getSimilarTable,
}
