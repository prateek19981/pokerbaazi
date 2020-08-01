import * as storage from '../../../../utils/storage'

const RESPONSE_TIMEOUT = 15000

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
        serverId: ele.serverId,
        gameType: data.classObj.gameId,
        isAnonymous: ele.anonymousTable !== 0,
        straddle: ele.straddle !== 0,
        tournamentName: ele.tournamentName,
      })
  })
  return result
}

async function cashGameTableListRequest(gameId, gameType, coinType, bigBlind) {
  let request = {}
  if (!this.session) {
    try {
      const userInfo = await storage.load('USER_SESSION_ID')
      if (userInfo) {
        request = {
          type: 'CashGameGroupTablesRequest',
          classObj: {
            bigBlind: bigBlind,
            gameId: gameId,
            gameType: gameType,
            coinType: coinType,
            sessionId: userInfo.sessionId,
            userId: userInfo.userId,
          },
        }
      } else {
        return new Error('getLobbyCashGamesTableList error load user')
      }
    } catch (err) {
      return new Error('getLobbyCashGamesTableList err' + err)
    }
  } else {
    request = {
      type: 'CashGameGroupTablesRequest',
      classObj: {
        bigBlind: bigBlind,
        gameId: gameId,
        gameType: gameType,
        coinType: coinType,
        sessionId: this.session.sessionId,
        userId: this.session.userId,
      },
    }
  }

  const responseTimeout = setTimeout(() => {
    return new Error('Lobby cash games table request timed out')
  }, RESPONSE_TIMEOUT)

  return await this.lobbySocket.emitAsync('request', request, (err, data) => {
    clearTimeout(responseTimeout)

    if (err) {
      console.error('err', err)
      return err
    }

    try {
      this.emit('fetchTableListResponse', parseCashGameTableDetails(JSON.parse(data)))
    } catch (err) {
      console.error('Error parsing CASH_GAME_GROUP_TABLE_REQUEST response: ', err)
      return err
    }
  })
}

export default {
  requestMethod: cashGameTableListRequest,
}
