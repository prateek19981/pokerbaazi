import { LobbyConnector } from '../../connector'
import { COIN_TYPE } from '@constants'

function processUserOpenTableList(this: LobbyConnector, response: any) {
  const source = response.classObj
  const openTableList = []

  if (source.tableDetails) {
    source.tableDetails.forEach(table => {
      table.maxPlayers <= 8 && openTableList.push({
        id: this.getId('table', this.parseString(table.tableId)),
        roomId: this.parseInt(table.tableId),
        gameId: this.parseInt(table.gameId),
        tourneyId: this.parseInt(table.tournamentId),
        serverId: this.parseInt(table.serverId),
        lobbyId: this.parseInt(table.lobbyId),
        gameType: this.parseInt(table.gameType),
        serverUrl: this.parseString(table.serverURL),
        numberOfSeats: this.parseInt(table.maxPlayers),
        coinTypeId: this.parseInt(table.coinTypeId || COIN_TYPE.CASH),
      })
    })
  }
  if (openTableList.length > 0) {
    this.fireDataEvent('table-close-home-navigation', {})
    this.fireDataEvent('table-close-tutorial', { tutorialClosedManually: true })
    this.fireDataEvent('current-playing-table', openTableList)
  }
}

async function getUserOpenTableList(this: LobbyConnector, gameType) {
  const session = this.getSession()
  try {
    await this.emitAsync(
      'userPlayedTableRequest', {
        sessionId: session.SESSION_ID,
        userId: session.USER_ID,
        gameType,
      }
    )
    return { success: true }
  } catch {
    return { success: false }
  }

}

export default {
  requestMethod: getUserOpenTableList,
  responseHandlers: [{
    triggerAction: 'CashGamePlayedTablesResponse',
    processMethod: processUserOpenTableList
  }, {
    triggerAction: 'OfcCashGamePlayedTablesResponse',
    processMethod: processUserOpenTableList
  }, {
    triggerAction: 'TournamentGamePlayedTablesResponse',
    processMethod: processUserOpenTableList
  }]
}
