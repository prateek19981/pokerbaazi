import * as util from '../../utils/util-functions'

function getPotAmountList(response, identifier) {
  const potList = identifier === 'Rit' ? response.potBetOrderRit : response.potBetOrder
  if (!potList) return null
  const res = []
  for (const key in potList) {
    if (Object.prototype.hasOwnProperty.call(potList, key)) res.push(Number(potList[key]))
  }
  return res
}

function tableAutoPotInfoResponseHandler(response) {
  if (!response) {
    return {
      totalPotAmount: -1,
      potAmountList: [],
      potAmountListRit: [],
    }
  }
  const res: any = {}
  try {
    res.totalPotAmount = response.potAmount
    res.potAmountList = getPotAmountList(response, 'notRit')
    res.potAmountListRit = getPotAmountList(response, 'Rit')
  } catch (err) {
    console.error('Error at tableAutoPotInfoResponseHandler', err)
    return err
  }
  return res
}

function tableHandStrengthResponseHandler(response) {
  if (!response) {
    return {
      userBestHand: null,
    }
  }

  const res: any = {}

  const getHandRankAndInfo = identifier => {
    if (response.winType && response.winType.indexOf('|') === -1) {
      return response.winType
    } else {
      const split = response.winType.split('|')
      return identifier === 'handRank' ? split[0] : split[1]
    }
  }

  const getUserCards = id => {
    let res: any = []
    try {
      for (const key in Object.keys(response.otherDetails)) {
        if (response.otherDetails[key].userId === id) {
          const splitCards = response.otherDetails[key].playersCards.split(',')
          res = res.concat(util.splitCardsUtil(splitCards))
        }
      }
    } catch (err) {
      console.error('Error at getUserCards', err)
      return err
    }
    return res
  }

  const handList = []
  try {
    const handListUserId = response.userId && response.userId.split('|')
    handListUserId &&
      handListUserId.map((id, index) => {
        handList.push({
          userBestHand: {
            userCards: getUserCards(id),
            tableCards: response.dealerWinCards
              ? util.getBestHandOrTableCards('tableCards', response)
              : null,
            bestHandCards: response.dealerCards
              ? util.getBestHandOrTableCards('bestHandCards', response)
              : null,
            handRank: getHandRankAndInfo('handRank'),
            handInfo: getHandRankAndInfo('handInfo'),
          },
        })
      })
  } catch (err) {
    console.error('Error at handStrengthResponseHandler ', err)
    return err
  }

  res.userBestHand = handList
  return res
}

function tableDealerCardsInfoResponseHandler(response) {
  if (!response) {
    return {
      dealerCards: {
        FLOP: [],
        TURN: [],
        RIVER: [],
      },
    }
  }
  let resp = []
  const res = {
    FLOP: [],
    TURN: [],
    RIVER: [],
  }

  try {
    const splitCards = response.dealerCards.split(',')
    const array = util.splitCardsUtil(splitCards)
    resp = resp.concat(array)
    splitCards.map((ele, index) => {
      if (index === 2) {
        res.FLOP = resp
        resp = []
      }
      if (index === 3) {
        res.TURN = resp
        resp = []
      }
      if (index === 4) {
        res.RIVER = resp
      }
    })
  } catch (err) {
    console.error('Error at tableDealerCardsInfoResponseHandler', err)
    return err
  }
  return {
    dealerCards: res,
    dealerCardsRit: {},
  }
}

export default {
  triggerAction: 'RoundResponse',
  responseHandlers: [
    {
      processMethod: null,
      mobxEventName: 'resetUserBadge',
    },
    {
      processMethod: null,
      mobxEventName: 'collectTableChips',
    },
    {
      processMethod: tableAutoPotInfoResponseHandler,
      mobxEventName: 'potInfo',
    },
    {
      processMethod: tableDealerCardsInfoResponseHandler,
      mobxEventName: 'dealerCards',
    },
    {
      processMethod: tableHandStrengthResponseHandler,
      mobxEventName: 'handStrength',
    },
  ],
}
