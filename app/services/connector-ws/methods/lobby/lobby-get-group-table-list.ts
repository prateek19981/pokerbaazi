import { LobbyConnector } from '../../connector'
// import { hash } from '@utils'

const parseCashGameTableDetails = (data) => {
  if (!data) return []

  const source = data.classObj.cashGameGroupTables
  return source.map(ele =>
    // ele.runItTwiceTable === 0 &&
    ({
      id: ele.id + '',
      // id: 'table-' + hash(`${ele.id}-${ele.tournamentId}-${ele.serverId}-${ele.lobbyId}`),
      averageStack: ele.averageStack,
      runItTwice: ele.runItTwiceTable !== 0,
      currentPlayersCount: ele.currentPlayerCount,
      maxPlayersCount: ele.maxPlayers,
      roomId: ele.id,
      tournamentId: ele.tournamentId,
      serverId: parseInt(ele.serverId),
      gameType: data.classObj.gameId,
      isAnonymous: ele.anonymousTable !== 0,
      straddle: ele.straddle !== 0,
      tournamentName: ele.tournamentName,
      serverURL: ele.serverURL,
      smallBlind: data.classObj.smallBlind,
      bigBlind: data.classObj.bigBlind,
      lobbyId: data.classObj.lobbyId,
    }),
  )

}

async function getCashGameTableList(this: LobbyConnector, gameId, gameType, coinType, bigBlind) {
  const session = this.getSession()

  const request = {
    type: 'CashGameGroupTablesRequest',
    classObj: {
      bigBlind: bigBlind,
      gameId: gameId,
      gameType: gameType,
      coinType: coinType,
      sessionId: session.SESSION_ID,
      userId: session.USER_ID,
    }
  }

  const response = await this._socket.emitAsync('request', request)
  return parseCashGameTableDetails(response)
  // this.emit('cashGameTableListResponse', parseCashGameTableDetails(response))
}

export default {
  requestMethod: getCashGameTableList,
}
