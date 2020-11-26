import { LobbyConnector } from '../../connector'

function processCashGameTableDetails(this: LobbyConnector, response: any) {
  const source = response.classObj
  let result = []

  if (source.cashGameGroupTables) {
    result = source.cashGameGroupTables.map(table =>
      ({
        id: this.getId('table', this.parseString(table.id)),
        averageStack: this.parseInt(table.averageStack),
        runItTwice: this.parseInt(table.runItTwiceTable) !== 0,
        currentPlayersCount: this.parseInt(table.currentPlayerCount),
        maxPlayersCount: this.parseInt(table.maxPlayers),
        roomId: this.parseInt(table.id),
        tourneyId: this.parseInt(table.tournamentId),
        serverId: this.parseInt(table.serverId),
        gameType: this.parseInt(source.gameId),
        isAnonymous: this.parseInt(table.anonymousTable) !== 0,
        isPrivate: this.parseInt(table.privateTable) !== 0,
        straddle: this.parseInt(table.straddle) !== 0,
        tournamentName: this.parseString(table.tournamentName),
        serverUrl: this.parseString(table.serverURL),
        smallBlind: this.parseInt(source.smallBlind),
        bigBlind: this.parseInt(source.bigBlind),
        lobbyId: this.parseInt(source.lobbyId),
      })
    )
  }

  this.fireEvent('lobby-cash-game-table-list-response', result)
  return result
}

async function getCashGameTableList(this: LobbyConnector, gameId, gameType, coinType, bigBlind) {

  const session = this.getSession()
  const response: any = await this.emitAsync(
    'CashGameGroupTablesRequest', {
      bigBlind: bigBlind,
      gameId: gameId,
      gameType: gameType,
      coinType: coinType,
      sessionId: session.SESSION_ID,
      userId: session.USER_ID
    }
  )

  const data = processCashGameTableDetails.call(this, response)

  return data
}

export default {
  requestMethod: getCashGameTableList
}
