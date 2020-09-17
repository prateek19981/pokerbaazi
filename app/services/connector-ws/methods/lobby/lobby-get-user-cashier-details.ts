import { LobbyConnector } from '../../connector'

function getCashierDetails(response) {
  if (!response) return {}

  function getCashierDetailsParams() {
    return [
      'realTotalBalance',
      'realWinBalance',
      'realPromoBalance',
      'realDepositBalance',
      'rewardPointsPromoBalance',
      'commissionWinBalance',
      'loyaltyLevelNumber',
      'playMoneyTotalBalance',
    ]
  }

  const res: any = {}
  getCashierDetailsParams().map(ele => {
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

  await this._socket.emitAsync('request', request)
}

export default {
  requestMethod: getUserCashierDetails,
  triggerAction: 'BalanceRefreshResponse',
  responseHandlers: [
    {
      processMethod: getCashierDetails,
      mobxEventName: 'cashierDetails',
    },
  ],
}
