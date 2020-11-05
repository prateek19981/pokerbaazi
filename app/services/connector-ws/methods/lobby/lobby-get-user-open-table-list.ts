import { LobbyConnector, RESPONSE_TIMEOUT } from '../../connector'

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

  const request = {
    type: 'userPlayedTableRequest',
    classObj: {
      sessionId: session.SESSION_ID,
      userId: session.USER_ID,
      gameType: gameType,
    },
  }

  return new Promise((resolve, reject) => {

    this._socket.emitAsync('request', request).catch()

    let timeout = null

    let autoResponseCount = 0
    let userOpenTableList = []

    const handler = (data) => {
      autoResponseCount++
      userOpenTableList = userOpenTableList.concat(data)
      if (autoResponseCount >= 2) {
        clearTimeout(timeout)
        resolve(userOpenTableList)
      }
    }

    const handleUserOpenTableList = handler
    const handleUserOpenOfcTableList = handler

    timeout = setTimeout(() => {

      this.off('userOpenTableList', handleUserOpenTableList)
      this.off('userOpenOfcTableList', handleUserOpenOfcTableList)

      reject(new Error('Played table response not received!'))
      // resolve([])

    }, RESPONSE_TIMEOUT)

    this.once('userOpenTableList', handleUserOpenTableList)
    this.once('userOpenOfcTableList', handleUserOpenOfcTableList)

  })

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
