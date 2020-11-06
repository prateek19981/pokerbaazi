import { LobbyConnector } from '../../connector'

function userOpenTableListHandler(this: LobbyConnector, response) {
  if (response && response.tableDetails) {
    return response.tableDetails.map(table => ({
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

  return []
}

async function getUserOpenTableList(this: LobbyConnector, gameType) {
  const session = this.getSession()

  const response = await this._socket.emitAsync(
    'userPlayedTableRequest', {
      sessionId: session.SESSION_ID,
      userId: session.USER_ID,
      gameType: gameType,
    }
  )

  return true

}

export default {
  requestMethod: getUserOpenTableList,
  responseHandlers: [{
    triggerAction: 'CashGamePlayedTablesResponse',
    mobxEventName: 'userOpenTableList',
    processMethod: userOpenTableListHandler,
  }, {
    triggerAction: 'OfcCashGamePlayedTablesResponse',
    mobxEventName: 'userOpenOfcTableList',
    processMethod: userOpenTableListHandler,
  }]
}
