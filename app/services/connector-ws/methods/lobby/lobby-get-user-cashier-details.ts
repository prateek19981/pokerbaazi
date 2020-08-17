import { LobbyConnector } from '../../connector'

function cashierDetailsResponseHandler(response) {
  if (!response) {
    return {
      realTotalBalance: null,
      realWinBalance: null,
      realPromoBalance: null,
      realDepositBalance: null,
      rewardPointsPromoBalance: null,
      commissionWinBalance: null,
      fppTotalBalance: null,
      loyaltyLevelNumber: null,
      loyaltyLevelName: null,
      playMoneyTotalBalance: null,
    }
  }

  function getCashierDetailsResponseParams() {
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
  getCashierDetailsResponseParams().map(ele => {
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

  try {
    await this._socket.emitAsync('request', request)
  } catch (err) {
    console.error('Error at getUserCashierDetails: ', err)
    return err
  }
}

export default {
  requestMethod: getUserCashierDetails,
  triggerAction: 'BalanceRefreshResponse',
  responseHandlers: [
    {
      processMethod: cashierDetailsResponseHandler,
      mobxEventName: 'cashierDetails',
    },
  ],
}
