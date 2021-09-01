import { LobbyConnector } from '@services'

function processUserBalance(this: LobbyConnector, response: any) {
  const source = response.classObj
  const result = { realTotalBalance: 0, realPromoBalance: 0, timestamp: 0 }
  result.realTotalBalance = this.parseInt(source.realTotalBalance)
  result.realPromoBalance = this.parseInt(source.realPromoBalance)
  result.timestamp = this.parseInt(source.timestamp)
  this.fireDataEvent('lobby-refresh-balance', result)
}

async function getUserBalance(this: LobbyConnector, gameType: number,) {
  const session = this.getSession()
  const response: any = await this.emitAsync('BalanceRefreshRequest', {
    sessionId: session.SESSION_ID,
    userId: session.USER_ID,
    gameType: gameType,
  })
}

export default {
  requestMethod: getUserBalance,
  responseHandlers: [{
    triggerAction: 'BalanceRefreshResponse',
    processMethod: processUserBalance
  }]
}
