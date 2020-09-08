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

  return {
    totalPotAmount: response.potAmount,
    potAmountList: getPotAmountList(response, 'notRit'),
    potAmountListRit: getPotAmountList(response, 'Rit'),
  }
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
    for (const key in Object.keys(response.otherDetails)) {
      if (response.otherDetails[key].userId === id) {
        const splitCards = response.otherDetails[key].playersCards.split(',')
        res = res.concat(util.splitCardsUtil(splitCards))
      }
    }

    return res
  }

  const handList = []
  const handListUserId = response.userId && response.userId.split('|')
  handListUserId &&
    handListUserId.map(id => {
      handList.push({
        userBestHand: {
          userCards: getUserCards(id),
          tableCards: response.dealerWinCards ? util.getBestHandOrTableCards('tableCards', response) : null,
          bestHandCards: response.dealerCards ? util.getBestHandOrTableCards('bestHandCards', response) : null,
          handRank: getHandRankAndInfo('handRank'),
          handInfo: getHandRankAndInfo('handInfo'),
        },
      })
    })

  res.userBestHand = handList
  return res
}

function dealerCardsInfoResponseHandler(response) {
  if (!response) return []

  let resp = []
  const splitCards = response.dealerCards.split(',')
  const array = util.splitCardsUtil(splitCards)
  resp = resp.concat(array)

  return { cards: resp }
}

export default {
  triggerAction: 'RoundResponse',
  responseHandlers: [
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
      mobxEventName: 'revealCards',
    },
    {
      processMethod: handStrengthResponseHandler,
      mobxEventName: 'handStrengthDetails',
    },
  ],
}
