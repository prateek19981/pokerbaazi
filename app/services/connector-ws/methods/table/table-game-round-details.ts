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

function autoPotInfoResponseHandler(response) {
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
    console.error('Error at AutoPotInfoResponseHandler: ', err)
    return err
  }
  return res
}

function handStrengthResponseHandler(response) {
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
      console.error('Error at getUserCards: ', err)
      return err
    }
    return res
  }

  const handList = []
  try {
    const handListUserId = response.userId && response.userId.split('|')
    handListUserId &&
      handListUserId.map(id => {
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
    console.error('Error at handStrengthResponseHandler: ', err)
    return err
  }

  res.userBestHand = handList
  return res
}

function dealerCardsInfoResponseHandler(response) {
  if (!response) {
    return {
      dealerCards: {
        flop: [],
        turn: [],
        river: [],
      },
    }
  }
  let resp = []
  const res = {
    flop: [],
    turn: [],
    river: [],
  }

  try {
    const splitCards = response.dealerCards.split(',')
    const array = util.splitCardsUtil(splitCards)
    resp = resp.concat(array)
    splitCards.map((ele, index) => {
      if (index === 2) {
        res.flop = resp
        resp = []
      }
      if (index === 3) {
        res.turn = resp
        resp = []
      }
      if (index === 4) {
        res.river = resp
      }
    })
  } catch (err) {
    console.error('Error at dealerCardsInfoResponseHandler: ', err)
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
      processMethod: autoPotInfoResponseHandler,
      mobxEventName: 'potInfo',
    },
    {
      processMethod: dealerCardsInfoResponseHandler,
      mobxEventName: 'dealerCards',
    },
    {
      processMethod: handStrengthResponseHandler,
      mobxEventName: 'handStrengthDetails',
    },
  ],
}
