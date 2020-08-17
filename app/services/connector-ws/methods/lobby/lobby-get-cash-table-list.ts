import { AsyncStorage } from '@utils'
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
        serverId: ele.serverId,
        gameType: data.classObj.gameId,
        isAnonymous: ele.anonymousTable !== 0,
        straddle: ele.straddle !== 0,
        tournamentName: ele.tournamentName,
      })
  })
  return result
}

async function getCashGameTableList(this: LobbyConnector, gameId, gameType, coinType, bigBlind) {
  let request = {}
  const session = this.getSession()

  if (!session) {
    try {
      // FIXME: NEVER DO THIS!!!
      const userInfo = await AsyncStorage.load('USER_SESSION_ID')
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
        return new Error('getCashGameTableList error load user')
      }
    } catch (err) {
      console.error('Error at getCashGameTableList: ', err)
      return err
    }
  } else {
    request = {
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
