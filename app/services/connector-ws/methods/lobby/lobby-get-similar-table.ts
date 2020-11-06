import { LobbyConnector } from '../../connector'

function processSimilarTable(this: LobbyConnector, response) {
  const table = response.tableDetailsObj
  let data = null

  if (table) {
    data = {
      ...table,
      id: this.parseInt(table.id) + '',
      roomId: this.parseInt(table.id),
      tournamentId: this.parseInt(table.tournamentId),
      serverId: this.parseInt(table.serverId),
      lobbyId: this.parseInt(table.lobbyId),
      gameType: this.parseInt(table.gameType),
      serverURL: this.parseString(table.serverURL),
    }
  }

  this.emit('similarTable', data)
}

async function getSimilarTable(this: LobbyConnector, tableInfo: any) {
  const session = this.getSession()

  const response: any = await this.emitAsync(
    'SimilarTablesRequest', {
      gameType: tableInfo.gameType,
      lobbyId: tableInfo.lobbyId,
      ofcTable: false,
      sessionId: session.SESSION_ID,
      tableId: tableInfo.roomId,
      userId: session.USER_ID,
    }
  )

  processSimilarTable.call(this, response.classObj)
}

export default {
  requestMethod: getSimilarTable,
}
