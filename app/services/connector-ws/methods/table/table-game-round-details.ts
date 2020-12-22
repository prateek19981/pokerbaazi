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

  const result: any = { }

  if (this.parseBool(source.handStrength)) {
    result.handStrength = this.parseString(source.handStrength)
  }

  result.timestamp = source.timestamp

  return result
}

function getUsersBalanceInfo(this: TableConnector, response: any) {
  const source = response.classObj

  const userInfo = { betChipsInfo: [], timestamp: 0 }

  if (Object.keys(source.userBalance).length) {

    for (const seatId in source.userBalance) {
      if (source.userBalance[seatId] > 0) {
        userInfo.betChipsInfo.push({ seatId: this.parseInt(seatId), balance: this.parseFloat(source.userBalance[seatId]) })
      }
    }

  }

  userInfo.timestamp = source.timestamp

  return userInfo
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
      : cards
  }

  result.timestamp = source.timestamp

  return result
}

function processRoundDetails(this: TableConnector, response: any) {
  const gameState: any = { }
  const collectChips: any = { }

  const handStrengthInfo = getHandStrengthInfo.call(this, response)
  const gamePots = getSplitPotsInfo.call(this, response)
  const openCards = getOpenCardsInfo.call(this, response)
  const usersBalance = getUsersBalanceInfo.call(this, response)
  const showHandStrength = this.parseBool(response.classObj.dealerBestCards) && this.parseBool(response.classObj.userBestCards)
  const flopState = 'postFlop'

  gameState.flopState = flopState
  gameState.openCards = openCards
  gameState.handStrength = handStrengthInfo.handStrength
  gameState.currentBetAmount = 0
  gameState.timestamp = response.classObj.timestamp

  collectChips.timestamp = response.classObj.timestamp

  // Data events
  this.fireDataEvent('table-reveal-cards', gameState)

  // Animation events
  this.fireAnimationEvent('table-open-cards-open', openCards)
  this.fireAnimationEvent('table-move-chips-collect-chips', collectChips)
  this.fireAnimationEvent('table-move-chips-update-pot-amounts', gamePots)
  this.fireAnimationEvent('table-player-badge-balance', usersBalance)
  this.fireAnimationEvent('table-player-badge-balance', usersBalance)

  if (showHandStrength) {
    this.fireAnimationEvent('table-player-hand-strength-show', handStrengthInfo)
  }

}

export default {
  responseHandlers: [{
    triggerAction: 'RoundResponse',
    processMethod: processRoundDetails
  }]
}
