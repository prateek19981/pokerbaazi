import { LobbyConnector } from '../../connector'

function userOpenTableListHandler(this: LobbyConnector, response) {
  let tableDetails = []
  if (response && response.tableDetails) {
    tableDetails = response.tableDetails.map(table => ({
      id: this.parseString(table.tableId),
      roomId: this.parseInt(table.tableId),
      gameId: this.parseInt(table.gameId),
      tournamentId: this.parseInt(table.tournamentId),
      serverId: this.parseInt(table.serverId),
      lobbyId: this.parseInt(table.lobbyId),
      gameType: this.parseInt(table.gameType),
      serverURL: this.parseString(table.serverURL),
    }))
  }
  this.emit('userOpenTableList', tableDetails)
}

function processUserOpenTableList(this: LobbyConnector, response) {
  let tableDetails = []
  if (response && response.tableDetails) {
    tableDetails = response.tableDetails.map(table => ({
      id: this.parseString(table.id),
      roomId: this.parseInt(table.id),
      gameId: this.parseInt(table.gameId),
      tournamentId: this.parseInt(table.tournamentId),
      serverId: this.parseInt(table.serverId),
      lobbyId: this.parseInt(table.lobbyId),
      gameType: this.parseInt(table.gameType),
      serverURL: this.parseString(table.serverURL),
    }))
  }

  this.emit('userOpenTableList', tableDetails)
}

function processUserOpenOfcTableList(this: LobbyConnector, response) {
  let tableDetails = []
  if (response && response.tableDetails) {
    tableDetails = response.tableDetails.map(table => ({
      id: this.parseString(table.id),
      roomId: this.parseInt(table.id),
      gameId: this.parseInt(table.gameId),
      tournamentId: this.parseInt(table.tournamentId),
      serverId: this.parseInt(table.serverId),
      lobbyId: this.parseInt(table.lobbyId),
      gameType: this.parseInt(table.gameType),
      serverURL: this.parseString(table.serverURL),
    }))
  }
  this.emit('userOpenTableList', tableDetails)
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
      processMethod: processUserOpenTableList,
    }, {
      triggerAction: 'OfcCashGamePlayedTablesResponse',
      processMethod: processUserOpenOfcTableList,
    }]
  )
  return response
}

export default {
  requestMethod: getUserOpenTableList,
  responseHandlers: [{
    triggerAction: 'CashGamePlayedTablesResponse',
    processMethod: processUserOpenTableList,
  }, {
    triggerAction: 'OfcCashGamePlayedTablesResponse',
    processMethod: processUserOpenOfcTableList,
  }]
}
