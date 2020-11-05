import { LobbyConnector, DEFAULT_RESPONSE_TIMEOUT } from '../../connector'

const userOpenTableListHandler = (response) => {
  if (response && response.tableDetails) {
    return response.tableDetails.map(table => ({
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

  return []
}

async function getUserOpenTableList(this: LobbyConnector, gameType) {
  const session = this.getSession()

  const response = await this._socket.emitAsync
  (
    'userPlayedTableRequest', {
      sessionId: session.SESSION_ID,
      userId: session.USER_ID,
      gameType: gameType,
    },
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
