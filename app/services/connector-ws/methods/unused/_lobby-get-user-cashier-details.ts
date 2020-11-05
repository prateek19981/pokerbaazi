import { LobbyConnector, RESPONSE_TIMEOUT } from '../../connector'

function getCashierDetails(response) {
  if (!response) return {}

  function getCashierDetailsParams() {
    return ['realTotalBalance', 'realWinBalance', 'realPromoBalance', 'realDepositBalance', 'rewardPointsPromoBalance', 'commissionWinBalance', 'loyaltyLevelNumber', 'playMoneyTotalBalance']
  }

  const res: any = {}
  getCashierDetailsParams().forEach(ele => {
    res[ele] = response[ele]
  })
  res.loyaltyLevelName = response.loyaltyLevelText
  res.fppTotalBalance = response.ucbTotalBalance

  return res
}

async function getUserCashierDetails(this: LobbyConnector, gameType) {
  const session = this.getSession()

  const request = {
    type: 'BalanceRefreshRequest',
    classObj: {
      userId: session.USER_ID,
      sessionId: session.SESSION_ID,
      gameType: gameType,
    },
  }

  return new Promise((resolve, reject) => {
    this._socket.emitAsync('request', request).catch()

    let timeout = null

    const handleCashierDetails = (data: any) => {
      clearTimeout(timeout)
      resolve(data)
    }

    timeout = setTimeout(() => {
      this.off('cashierDetails', handleCashierDetails)

      reject(new Error('Cashier details not received!'))
    }, RESPONSE_TIMEOUT)

    this.once('cashierDetails', handleCashierDetails)
  })

}

export default {
  requestMethod: getUserCashierDetails,
  responseHandlers: [{
    triggerAction: 'BalanceRefreshResponse',
    mobxEventName: 'cashierDetails',
    processMethod: getCashierDetails,
  }]
}
