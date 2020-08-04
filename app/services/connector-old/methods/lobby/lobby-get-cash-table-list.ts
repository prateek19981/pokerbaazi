import * as storage from '../../../../utils/storage'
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
  if (!this._session) {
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
        return new Error('getCashGameTableList error load user')
      }
    } catch (err) {
      return new Error('getCashGameTableList err' + err)
    }
  } else {
    request = {
      type: 'CashGameGroupTablesRequest',
      classObj: {
        bigBlind: bigBlind,
        gameId: gameId,
        gameType: gameType,
        coinType: coinType,
        sessionId: this._session.SESSION_ID,
        userId: this._session.USER_ID,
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
