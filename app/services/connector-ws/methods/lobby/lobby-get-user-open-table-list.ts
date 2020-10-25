import { LobbyConnector } from '../../connector'

async function getUserOpenTableList(this: LobbyConnector, gameType) {

  const session = this.getSession()

  const request = {
    type: 'userPlayedTableRequest',
    classObj: {
      sessionId: session.SESSION_ID,
      userId: session.USER_ID,
      gameType: gameType,
    },
  }

  await this._socket.emitAsync('request', request)
}

const userOpenTableListHandler = response => {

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

  return null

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
  }],
}
