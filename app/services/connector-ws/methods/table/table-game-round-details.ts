import * as util from './utils'
import { TableConnector } from '@services'

function getHandStrengthDetails(this: TableConnector, response) {
  const data = {
    handStrength: '',
    timestamp: 0,
  }
  if (response && response.handStrength) {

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
    data.handStrength = this.parseString(response.handStrength)
    data.timestamp = this.parseInt(response.timestamp)
  }
  return data
}

function getDealerCardsDetails(this: TableConnector, response) {
  const data = {
    cards: [],
    timestamp: 0,
  }
  if (response && response.dealerCards) {
    data.cards = util.splitCardsUtil.call(this, response.dealerCards)
    data.timestamp = this.parseInt(response.timestamp)
  }
  return data
}

function getFlopValue(this: TableConnector, response) {
  const data = {
    flopValue: 'preFlop',
    timestamp: 0,
  }
  if (response) {
    data.flopValue = 'postFlop'
    data.timestamp = this.parseInt(response.timestamp)
  }
  return data
}

function processRoundDetails(this: TableConnector, response) {
  this.emit('collectTableChips', response)
  this.emit('potInfo', util.getPotInfo.call(this, response))
  this.emit('revealCards', getDealerCardsDetails.call(this, response))
  this.emit('handStrengthDetails', getHandStrengthDetails.call(this, response))
  this.emit('flopValue', getFlopValue.call(this, response))

}

export default {
  responseHandlers: [{
    triggerAction: 'RoundResponse',
    processMethod: processRoundDetails,
  }]
}
