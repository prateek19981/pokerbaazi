import { LobbyConnector } from '../../connector'

function processUserOpenTableList(this: LobbyConnector, response) {
  let tableDetails = []
  if (response && response.tableDetails) {
    tableDetails = response.tableDetails.map(table => ({
      id: table.tableId + '',
      roomId: table.tableId,
      gameId: table.gameId,
      tournamentId: table.tournamentId,
      serverId: +table.serverId,
      lobbyId: table.lobbyId,
      gameType: table.gameType,
      serverURL: table.serverURL,
    }))
  }
  this.emit('userOpenTableList', tableDetails)
}

function processUserOpenOfcTableList(this: LobbyConnector, response) {
  let tableDetails = []
  if (response && response.tableDetails) {
    tableDetails = response.tableDetails.map(table => ({
      id: table.tableId + '',
      roomId: table.tableId,
      gameId: table.gameId,
      tournamentId: table.tournamentId,
      serverId: +table.serverId,
      lobbyId: table.lobbyId,
      gameType: table.gameType,
      serverURL: table.serverURL,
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
