import { TableConnector } from '@services'

function getCardRank(this: TableConnector, rank: string) {
  if (rank === '11') return 'J'
  else if (rank === '12') return 'Q'
  else if (rank === '13') return 'K'
  else return 'A'
}

function getCardSuit(this: TableConnector, suit: string) {
  if (suit === 'heart') return 'H'
  else if (suit === 'spade') return 'S'
  else if (suit === 'club') return 'C'
  else return 'D'
}

function getFormattedCards(this: TableConnector, cards: any) {
  const result = []

  if (cards) {
    cards.split('~').toString().split(',').forEach((item, index) => {

      item = this.parseString(item)

      if (item === 'card_back') {
        result.push('CB')
      } else if (item === '0' || item === '1') {
      } else {
        const cardsSplitted = item.split('_')
        const cardSuit = getCardSuit.call(this, this.parseString(cardsSplitted[0]))
        const cardRank = this.parseInt(cardsSplitted[1]) > 10 ? getCardRank.call(this, this.parseString(cardsSplitted[1])) : this.parseString(cardsSplitted[1])
        const card = cardRank + cardSuit
        result.push(card)
      }
    })
  }

  return result
}

function getSplitPotsInfo(this: TableConnector, response: any) {
  const source = response.classObj
  const result = { gamePots: [], timestamp: 0 }

  Object.values(source.potBetOrder || { }).forEach(pot => result.gamePots.push(this.parseFloat(pot)))
  Object.values(source.potBetOrderRit || { }).forEach(pot => result.gamePots.push(this.parseFloat(pot)))

  result.timestamp = source.timestamp

  return result
}

function getHandStrengthInfo(this: TableConnector, response: any) {
  const source = response.classObj

  if (source.handStrength) {
    return this.parseString(source.handStrength)
  }

  return ''
}

function getOpenCardsInfo(this: TableConnector, response: any) {
  const source = response.classObj
  const result = { openCards: { }, timestamp: 0 }

  if (source.dealerCards || source.dealerCardsRit) {
    const dealerCards = this.parseString(source.dealerCards || '')
    const dealerCardsRit = this.parseString(source.dealerCardsRit || '')
    const cards = getFormattedCards.call(this, this.parseString(dealerCards))
    const cardsRit = dealerCardsRit ? getFormattedCards.call(this, this.parseString(dealerCardsRit)) : []
    result.openCards = cards.length === 5
      ? cards.concat(cardsRit.map(card => cards.includes(card) ? null : card))
      : cards;
  }

  result.timestamp = source.timestamp

  return result
}

function processRoundDetails(this: TableConnector, response: any) {
  const gameState: any = { }
  const collectChips: any = { }

  // FIXME: Should handle and update userBalance and potAmouint fields!
  // 42/ws/100365,["response","{\"classObj\":{\"otherDetails\":null,\"otherDetailsRit\":null,\"potAmount\":20000.00,\"winnerResult\":null,\"winnerName\":null,\"finalWinAmount\":null,\"winAmountRit\":null,\"tableIndexRit\":null,\"balanceRit\":null,\"tempBetBalanceRit\":null,\"winnerResultRit\":null,\"userIdRit\":null,\"winnerNameRit\":null,\"winTypeRit\":null,\"finalWinAmountRit\":null,\"rakeRit\":null,\"revenueRit\":null,\"dealerWinCards\":null,\"dealerWinCardsRit\":null,\"dealerCardsRit\":null,\"finalRake\":3.50,\"userWinCards\":null,\"error\":0,\"extraAmount\":{\"0\":0,\"5\":5000.00},\"finalWinResult\":null,\"winAmountNoRake\":null,\"finalWinResultRit\":null,\"userWinCardsRit\":null,\"winAmountNoRakeRit\":null,\"showCardDetails\":{},\"gameResponse\":true,\"initUniqueId\":\"1607346463700\",\"windowType\":0,\"potBetOrderRit\":null,\"dealerBestCards\":null,\"matchCards\":\"\",\"matchType\":\"\",\"dealerRoundName\":null,\"finalRakeRit\":null,\"handStrength\":null,\"userBestCards\":null,\"userId\":null,\"roomId\":100365,\"tournamentId\":null,\"userBalance\":{\"0\":0.00,\"5\":5000.00},\"balance\":null,\"playerInGame\":false,\"playGroupId\":\"1607346391834\",\"rake\":null,\"revenue\":null,\"winType\":null,\"realRevenue\":null,\"bonusRevenue\":null,\"realRevenueAmount\":null,\"serviceTaxAmount\":null,\"tableIndex\":null,\"runItTwice\":false,\"playerCards\":null,\"flipPlayerCards\":{\"0\":{\"playersCards\":\"diamond_2,club_9\",\"userName\":\"user310\",\"userId\":10310,\"tableIndex\":5},\"1\":{\"playersCards\":\"heart_3,spade_5\",\"userName\":\"user777\",\"userId\":10777,\"tableIndex\":0}},\"potBetOrder\":{\"0\":20000.00},\"details\":{\"0\":{\"isFolded\":\"false\",\"playersCards\":\"card_back,card_back\",\"userId\":10310,\"tableIndex\":5},\"1\":{\"isFolded\":\"false\",\"playersCards\":\"heart_3,spade_5\",\"userId\":10777,\"tableIndex\":0}},\"showCardSize\":0,\"action\":\"RoundResponse\",\"dealerCards\":\"spade_6,heart_7,heart_12,diamond_7,heart_10\",\"winAmount\":null,\"tempBetBalance\":null},\"timestamp\": 1607346463704}"]

  const gamePots = getSplitPotsInfo.call(this, response)
  const openCards = getOpenCardsInfo.call(this, response)
  const handStrength = getHandStrengthInfo.call(this, response)
  const flopState = 'postFlop'

  gameState.flopState = flopState
  gameState.openCards = openCards // FIXME: Do we need this in model also?
  gameState.handStrength = handStrength
  gameState.currentBetAmount = 0
  gameState.timestamp = response.classObj.timestamp

  collectChips.timestamp = response.classObj.timestamp

  // Data events
  this.fireDataEvent('table-reveal-cards', gameState)

  // Animation events
  this.fireAnimationEvent('table-open-cards-open', openCards)
  this.fireAnimationEvent('table-move-chips-collect-chips', collectChips)
  this.fireAnimationEvent('table-move-chips-update-pot-amounts', gamePots)
}

export default {
  responseHandlers: [{
    triggerAction: 'RoundResponse',
    processMethod: processRoundDetails
  }]
}
