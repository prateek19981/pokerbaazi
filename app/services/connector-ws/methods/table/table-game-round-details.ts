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
        res = res.concat(util.splitCardsUtil(response.otherDetails[key].playersCards))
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
  const array = util.splitCardsUtil(response.dealerCards)
  resp = resp.concat(array)

  return { cards: resp }
}

const flopValueHandler = response => {
  if (!response) return { flopValue: 'preFlop' }

  return { flopValue: 'postFlop' }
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
    {
      processMethod: flopValueHandler,
      mobxEventName: 'flopValue',
    },
  ],
}
