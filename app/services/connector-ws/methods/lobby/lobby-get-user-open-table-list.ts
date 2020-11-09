import { LobbyConnector } from '../../connector'

function processUserOpenTableList(this: LobbyConnector, response) {
  let openTableList = []
  if (response && response.tableDetails) {
    openTableList = response.tableDetails.map(table => ({
      id: this.getId('table', this.parseString(response.id)),
      roomId: this.parseInt(table.id),
      gameId: this.parseInt(table.gameId),
      tourneyId: this.parseInt(table.tournamentId),
      serverId: this.parseInt(table.serverId),
      lobbyId: this.parseInt(table.lobbyId),
      gameType: this.parseInt(table.gameType),
      serverUrl: this.parseString(table.serverURL)
    }))
  }

  return openTableList
}

async function getUserOpenTableList(this: LobbyConnector, gameType) {
  const session = this.getSession()

  const response: any = await this.emitAsync(
    'userPlayedTableRequest', {
      sessionId: session.SESSION_ID,
      userId: session.USER_ID,
      gameType: gameType,
    },
    [{
      triggerAction: 'CashGamePlayedTablesResponse',
      processMethod: processUserOpenTableList
    }, {
      triggerAction: 'OfcCashGamePlayedTablesResponse',
      processMethod: processUserOpenTableList
    }]
  )
  const openTables = []
  if (response['CashGamePlayedTablesResponse']) openTables.push(...response['CashGamePlayedTablesResponse'])
  if (response['OfcCashGamePlayedTablesResponse']) openTables.push(...response['OfcCashGamePlayedTablesResponse'])
  return openTables
}

// FIXME: Ask BJ, can we remove below two triggerAction?

export default {
  requestMethod: getUserOpenTableList,
  responseHandlers: [{
    triggerAction: 'CashGamePlayedTablesResponse',
    processMethod: processUserOpenTableList
  }, {
    triggerAction: 'OfcCashGamePlayedTablesResponse',
    processMethod: processUserOpenTableList
  }]
}
