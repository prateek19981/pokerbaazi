import { LobbyConnector } from '../../connector'
import { getGameVariant } from '../../utils'

function processCashGameTableDetails(this: LobbyConnector, response, isAutoResponse) {
  let data = []

  if (response && response.cashGameGroupTables) {
    const source = response.cashGameGroupTables
    data = source.map(table =>
      ({
        id: this.getId('table', this.parseString(table.id)),
        averageStack: this.parseInt(table.averageStack),
        runItTwice: this.parseInt(table.runItTwiceTable) !== 0,
        currentPlayersCount: this.parseInt(table.currentPlayerCount),
        maxPlayersCount: this.parseInt(table.maxPlayers),
        roomId: this.parseInt(table.id),
        tourneyId: this.parseInt(table.tournamentId),
        serverId: this.parseInt(table.serverId),
        gameType: this.parseInt(response.gameId),
        isAnonymous: this.parseInt(table.anonymousTable) !== 0,
        straddle: this.parseInt(table.straddle) !== 0,
        tournamentName: this.parseString(table.tournamentName),
        serverUrl: this.parseString(table.serverURL),
        smallBlind: this.parseInt(response.smallBlind),
        bigBlind: this.parseInt(response.bigBlind),
        lobbyId: this.parseInt(response.lobbyId),
        gameVariant: this.parseString(getGameVariant(this.parseString(table.gameId)))
      })
    )
  }

  if (isAutoResponse) this.fireEvent('lobby-cash-game-table-list-response', data)
  return data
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

  const data = processCashGameTableDetails.call(this, response.classObj)

  return data
}

export default {
  requestMethod: getCashGameTableList
}
