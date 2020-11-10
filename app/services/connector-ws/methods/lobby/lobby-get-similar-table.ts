import { LobbyConnector } from '../../connector'

function processSimilarTable(this: LobbyConnector, response) {
  let data = null

  if (response && response.tableDetailsObj) {
    const table = response.tableDetailsObj
    data = {
      id: this.getId('table', this.parseString(table.id)),
      roomId: this.parseInt(table.id),
      tourneyId: this.parseInt(table.tournamentId),
      serverId: this.parseInt(table.serverId),
      lobbyId: this.parseInt(table.lobbyId),
      gameType: this.parseInt(table.gameType),
      gameId: this.parseInt(table.gameId),
      serverUrl: this.parseString(table.serverURL)
    }
  }

  // this.fireEvent('lobby-similar-table', data)
  return data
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
      userId: session.USER_ID
    }
  )

  console.log('response: ', response)

  return processSimilarTable.call(this, response.classObj)
}

export default {
  requestMethod: getSimilarTable
}
