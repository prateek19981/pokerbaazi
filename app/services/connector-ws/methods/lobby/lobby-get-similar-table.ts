import { LobbyConnector } from '../../connector'

function processSimilarTable(this: LobbyConnector, response: any) {
  const source = response.classObj
  const result = { success: true, data: null }

  if (source.tableDetailsObj) {
    const table = source.tableDetailsObj
    result.data = {
      id: this.getId('table', this.parseString(table.id)),
      roomId: this.parseInt(table.id),
      tourneyId: this.parseInt(table.tournamentId),
      serverId: this.parseInt(table.serverId),
      lobbyId: this.parseInt(table.lobbyId),
      gameType: this.parseInt(table.gameType),
      gameId: this.parseInt(table.gameId),
      serverUrl: this.parseString(table.serverURL),
      coinTypeId: this.parseInt(table.coinType),
      numberOfSeats: this.parseInt(table.maxPlayers)
    }
  }

  return result
}

async function getSimilarTable(this: LobbyConnector, tableInfo: any) {
  const session = this.getSession()
  try {
    const response: any = await this.emitAsync('SimilarTablesRequest', {
      gameType: tableInfo.gameType,
      lobbyId: tableInfo.lobbyId,
      ofcTable: false,
      sessionId: session.SESSION_ID,
      tableId: tableInfo.roomId,
      userId: session.USER_ID,
    })
    return processSimilarTable.call(this, response)
  } catch {
    return { success: false }
  }

}

export default {
  requestMethod: getSimilarTable
}
