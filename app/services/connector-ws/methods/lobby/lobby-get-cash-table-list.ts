import { LobbyConnector } from '../../connector'

const parseCashGameTableDetails = data => {
  const result = []
  const source = data.classObj.cashGameGroupTables
  source.map(ele => {
    ele.runItTwiceTable === 0 &&
      result.push({
        id: ele.id,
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
        smallBlind: data.classObj.smallBlind,
        bigBlind: data.classObj.bigBlind,
        lobbyId: data.classObj.lobbyId,
      })
  })
  return result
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
    },
  }

  try {
    const response = await this._socket.emitAsync('request', request)
    this.emit('cashGameTableListResponse', parseCashGameTableDetails(response))
  } catch (err) {
    console.error('Error at getCashGameTableList: ', err)
    return err
  }
}

export default {
  requestMethod: getCashGameTableList,
}
