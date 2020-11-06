import { LobbyConnector } from '../../connector'

async function getSimilarTable(this: LobbyConnector, tableInfo: any) {
  const session = this.getSession()

  const response = await this._socket.emitAsync(
    'SimilarTablesRequest', {
      gameType: tableInfo.gameType,
      lobbyId: tableInfo.lobbyId,
      ofcTable: false,
      sessionId: session.SESSION_ID,
      tableId: tableInfo.roomId,
      userId: session.USER_ID,
    }
  )

  const table = response.classObj.tableDetailsObj

  // return table
  //   ? {
  //     ...table,
  //     id: this.parseInt(table.id) + '',
  //     roomId: this.parseInt(table.id),
  //     tournamentId: this.parseInt(table.tournamentId),
  //     serverId: this.parseInt(table.serverId),
  //     lobbyId: this.parseInt(table.lobbyId),
  //     gameType: this.parseInt(table.gameType),
  //     serverURL: this.parseString(table.serverURL),
  //   }
  //   : null
}

export default {
  requestMethod: getSimilarTable,
}
