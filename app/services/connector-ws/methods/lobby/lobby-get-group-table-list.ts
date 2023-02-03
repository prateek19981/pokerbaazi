import { LobbyConnector } from '../../connector'

function processCashGameTableDetails(this: LobbyConnector, response: any) {
  const source = response.classObj
  const result = { success: true, list: [] }

  if (source.cashGameGroupTables) {
    source.cashGameGroupTables.forEach(table => {

      const isPrivate = !!this.parseInt(table.privateTable)
      const hasNumberOfSeats = this.parseInt(table.maxPlayers) <= 8

      const isTableSupported = !isPrivate && hasNumberOfSeats

      isTableSupported && result.list.push({
        id: this.getId('table', this.parseString(table.id)),
        averageStack: this.parseInt(table.averageStack),
        minBuyIn: this.parseInt(table.minBuyIn),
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
        isTurbo: this.parseBool(table.turbo),
        newGameEngine: false,
        uniquePlayerId: 0,
        zoomConfigId: 0,
        coinTypeId: this.parseInt(table.coinType),
      })
    })
  }

  result.list.sort((a, b) => {
    let sortOrder = a.currentPlayersCount > b.currentPlayersCount ? -1 : 1
    if (b.currentPlayersCount === b.maxPlayersCount && a.currentPlayersCount !== a.maxPlayersCount) {
      sortOrder = -1
    }
    if (a.currentPlayersCount === a.maxPlayersCount && b.currentPlayersCount !== b.maxPlayersCount) {
      sortOrder = 1
    }
    if (a.currentPlayersCount === 0) {
      sortOrder = 1
    }
    if (b.currentPlayersCount === 0) {
      sortOrder = -1
    }
    return sortOrder
  })

  return result
}

async function getCashGameTableList(this: LobbyConnector, gameId, gameType, coinType, bigBlind) {

  const session = this.getSession()
  try {
    const response: any = await this.emitAsync(
      'CashGameGroupTablesRequest', {
        bigBlind,
        gameId,
        gameType,
        coinType,
        sessionId: session.SESSION_ID,
        userId: session.USER_ID
      }
    )
    return processCashGameTableDetails.call(this, response)
  } catch {
    return { success: false }
  }

}

export default {
  requestMethod: getCashGameTableList
}
