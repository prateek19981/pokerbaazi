import { LobbyConnector } from '../../connector'

// TODO: Ask BJ why there are two same methods here.

function userOpenTableListHandler(this: LobbyConnector, response) {
  let tableDetails = []

  if (response && response.tableDetails) {
    tableDetails = response.tableDetails.map(table => ({
      id: this.getId('table', this.parseString(response.tableId)),
      roomId: this.parseInt(table.tableId),
      gameId: this.parseInt(table.gameId),
      tourneyId: this.parseInt(table.tournamentId),
      serverId: this.parseInt(table.serverId),
      lobbyId: this.parseInt(table.lobbyId),
      gameType: this.parseInt(table.gameType),
      serverURL: this.parseString(table.serverURL),
    }))
  }

  this.emit('auto-user-open-table-list', tableDetails)
}

function processUserOpenTableList(this: LobbyConnector, response) {
  let tableDetails = []

  if (response && response.tableDetails) {
    tableDetails = response.tableDetails.map(table => ({
      id: this.getId('table', this.parseString(response.id)),
      roomId: this.parseInt(table.id),
      gameId: this.parseInt(table.gameId),
      tourneyId: this.parseInt(table.tournamentId),
      serverId: this.parseInt(table.serverId),
      lobbyId: this.parseInt(table.lobbyId),
      gameType: this.parseInt(table.gameType),
      serverURL: this.parseString(table.serverURL),
    }))
  }

  this.emit('auto-user-open-table-list', tableDetails)
}

function processUserOpenOfcTableList(this: LobbyConnector, response) {
  let tableDetails = []

  if (response && response.tableDetails) {
    tableDetails = response.tableDetails.map(table => ({
      id: this.getId('table', this.parseString(response.id)),
      roomId: this.parseInt(table.id),
      gameId: this.parseInt(table.gameId),
      tourneyId: this.parseInt(table.tournamentId),
      serverId: this.parseInt(table.serverId),
      lobbyId: this.parseInt(table.lobbyId),
      gameType: this.parseInt(table.gameType),
      serverURL: this.parseString(table.serverURL),
    }))
  }

  this.emit('auto-user-open-table-list', tableDetails)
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
      processMethod: processUserOpenOfcTableList
    }]
  )
}

export default {
  requestMethod: getUserOpenTableList
}
