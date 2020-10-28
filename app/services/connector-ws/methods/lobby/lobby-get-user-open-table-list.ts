import { LobbyConnector } from '../../connector'

const error = new Error('Played table response not received!')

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

  // TODO: Uncomment once auto-open table is implemented in prod backend.
  // const timeOut = setTimeout(() => {
  //   throw error
  // }, 5000)
  //
  // let isCashTableResolved = false
  // let isOfcTableResolved = false

  // const userOpenTableList = new Promise((resolve, reject) =>
  //   this.once('userOpenTableList', data => {
  //     if (data) {
  //       isCashTableResolved = true
  //       if (isCashTableResolved && isOfcTableResolved) clearTimeout(timeOut)
  //       console.log('', data)
  //       resolve(data)
  //     } else reject(error)
  //   }),
  // )

  // const userOpenOfcTableList = new Promise((resolve, reject) =>
  //   this.once('userOpenOfcTableList', data => {
  //     if (data) {
  //       isOfcTableResolved = true
  //       if (isCashTableResolved && isOfcTableResolved) clearTimeout(timeOut)
  //       console.log('', data)
  //       resolve(data)
  //     } else reject(error)
  //   }),
  // )

  // const result = Promise.all([userOpenTableList, userOpenOfcTableList]).then(res => {
  //   return { cashTableList: res[0], ofcTableList: res[1] }
  // })

  await this._socket.emitAsync('request', request)

  // return result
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
