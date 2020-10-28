import { LobbyConnector } from '../../connector'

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

  const result = new Promise((resolve, reject) => {

    this._socket.emitAsync('request', request).catch()

    let timeout = null

    let autoResponseCount = 0
    let userOpenTableList = []

    const handler = (name, data) => {
      autoResponseCount++
      userOpenTableList = userOpenTableList.concat(data)
      if (autoResponseCount >= 2) {
        clearTimeout(timeout)
        resolve(userOpenTableList)
      }
    }

    const handleUserOpenTableList = handler.bind(this, 'userOpenTableList')
    const handleUserOpenOfcTableList = handler.bind(this, 'userOpenOfcTableList')

    timeout = setTimeout(() => {

      this.off('userOpenTableList', handleUserOpenTableList)
      this.off('userOpenOfcTableList', handleUserOpenOfcTableList)

      // TODO: Replace with a rejection once this is in prod.
      // reject(new Error('Played table response not received!'))
      resolve([])

    }, 5000)

    this.once('userOpenTableList', handleUserOpenTableList)
    this.once('userOpenOfcTableList', handleUserOpenOfcTableList)

  })

  return result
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
