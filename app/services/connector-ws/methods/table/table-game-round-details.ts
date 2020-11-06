import * as util from './utils'
import { TableConnector } from '@services'

function getPotInfo(this: TableConnector, response) {
  if (!response) return {}

  const nonRitPots = response.potBetOrder ? Object.values(response.potBetOrder) : []
  const ritPots = response.potBetOrderRit ? Object.values(response.potBetOrderRit) : []
  return { potAmountList: [...nonRitPots, ...ritPots] }
}

function getHandStrengthDetails(this: TableConnector, response) {
  if (!response) return {}

  // const getHandRankAndInfo = (identifier) => {
  //   if (response.winType && response.winType.indexOf('|') === -1) {
  //     return response.winType
  //   } else {
  //     const split = response.winType.split('|')
  //     return identifier === 'handRank' ? split[0] : split[1]
  //   }
  // }
  //
  // const getUserCards = (id) => {
  //   let res: any = []
  //   for (const key in Object.keys(response.otherDetails)) {
  //     if (response.otherDetails[key].userId === id) {
  //       res = res.concat(util.splitCardsUtil(response.otherDetails[key].playersCards))
  //     }
  //   }
  //
  //   return res
  // }
  //
  // const handList = []
  // const handListUserId = response.userId && response.userId.split('|')
  // handListUserId &&
  //   handListUserId.map(id => {
  //     handList.push({
  //       userBestHand: {
  //         userCards: getUserCards(id),
  //         tableCards: response.dealerWinCards ? util.getBestHandOrTableCards(response, 'tableCards') : null,
  //         bestHandCards: response.dealerCards ? util.getBestHandOrTableCards(response, 'bestHandCards') : null,
  //         handRank: getHandRankAndInfo('handRank'),
  //         handInfo: getHandRankAndInfo('handInfo'),
  //       },
  //     })
  //   })
  //
  // return { userBestHand: handList }

  return { handStrength: this.parseString(response.handStrength) }
}

function getDealerCardsDetails(this: TableConnector, response) {
  if (!response) return []

  let resp = []
  const array = util.splitCardsUtil.call(this, response.dealerCards)
  resp = resp.concat(array)

  return { cards: resp }
}

function getFlopValue(this: TableConnector, response) {
  if (!response) return { flopValue: 'preFlop' }

  return { flopValue: 'postFlop' }
}

export default {
  responseHandlers: [{
    triggerAction: 'RoundResponse',
    mobxEventName: 'collectTableChips',
    processMethod: null,
  }, {
    triggerAction: 'RoundResponse',
    mobxEventName: 'potInfo',
    processMethod: getPotInfo,
  }, {
    triggerAction: 'RoundResponse',
    mobxEventName: 'revealCards',
    processMethod: getDealerCardsDetails,
  }, {
    triggerAction: 'RoundResponse',
    mobxEventName: 'handStrengthDetails',
    processMethod: getHandStrengthDetails,
  }, {
    triggerAction: 'RoundResponse',
    mobxEventName: 'flopValue',
    processMethod: getFlopValue,
  }]
}
