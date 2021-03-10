import { TableConnector } from '@services'

// @ts-ignore
function getCardRank(this: TableConnector, rank: string) {
  if (rank === '11') return 'J'
  else if (rank === '12') return 'Q'
  else if (rank === '13') return 'K'
  else if (rank === '14') return 'A'
  else { console.warn('Not found rank in RoundResponse', rank) }
}

// @ts-ignore
function getCardSuit(this: TableConnector, suit: string) {
  if (suit === 'heart') return 'H'
  else if (suit === 'spade') return 'S'
  else if (suit === 'club') return 'C'
  else if (suit === 'diamond') return 'D'
  else { console.warn('Not found suit in RoundResponse', suit) }
}

function getFormattedCards(this: TableConnector, cards: any) {
  const result = []

  if (cards) {
    cards.split('~').toString().split(',').forEach((item, index) => {

      item = this.parseString(item)

      if (item) {

        if (item === 'card_back') {
          result.push('CB')
        } else if (item === '0' || item === '1') {
        } else if (item === 'null') {
          result.push(null)
        } else {
          const cardsSplitted = item.split('_')
          const cardSuit = getCardSuit.call(this, this.parseString(cardsSplitted[0]))
          const cardRank = this.parseInt(cardsSplitted[1]) > 10
            ? getCardRank.call(this, this.parseString(cardsSplitted[1]))
            : this.parseString(cardsSplitted[1])
          const card = cardRank + cardSuit
          result.push(card)
        }

      }
    })
  }

  return result
}

function getOpenCardsInfo(this: TableConnector, response: any) {
  const source = response.classObj
  const result = { openCards: { }, timestamp: 0 }

  const dealerCards = this.parseString(source.dealerCards || '')
  const dealerCardsRit = this.parseString(source.dealerCardsRit || '')

  const cards = dealerCards ? getFormattedCards.call(this, dealerCards) : []
  const cardsRit = dealerCardsRit ? getFormattedCards.call(this, dealerCardsRit) : []

  result.openCards = [...cards, ...cardsRit]
  result.timestamp = source.timestamp

  return result
}

function getHandStrengthInfo(this: TableConnector, response: any) {
  const source = response.classObj

  const result: any = { }

  if (this.parseBool(source.handStrength)) {
    const { openCards } = getOpenCardsInfo.call(this, response)

    let flopState = 'flop'

    if (openCards.length === 3) {
      flopState = 'flop'
    } else if (openCards.length === 4) {
      flopState = 'turn'
    } else if (openCards.length === 5) {
      flopState = 'river'
    } else if (openCards.length === 8) {
      flopState = 'flopRit'
    } else if (openCards.length === 9) {
      flopState = 'turnRit'
    } else if (openCards.length === 10) {
      flopState = 'riverRit'
    }

    result.handStrength = this.parseString(source.handStrength)
    result.flopState = flopState
  }

  result.timestamp = source.timestamp

  return result
}

function processRoundDetails(this: TableConnector, response: any) {
  const source = response.classObj
  const gameState: any = { }
  const playerBadge: any = { }
  const hideHandStrength: any = { }

  const handStrengthInfo = getHandStrengthInfo.call(this, response)
  const openCardsInfo = getOpenCardsInfo.call(this, response)
  const showHandStrength = this.parseBool(source.dealerBestCards) && this.parseBool(source.userBestCards)
  const flopState = 'postFlop'

  gameState.flopState = flopState
  gameState.openCards = openCardsInfo.openCards
  gameState.handStrength = handStrengthInfo.handStrength
  gameState.currentBetAmount = 0
  gameState.timestamp = null

  hideHandStrength.timestamp = null

  playerBadge.isNextRound = true
  playerBadge.timestamp = response.classObj.timestamp

  // Data event
  this.fireDataEvent('table-reveal-cards', gameState)

  // Animation events
  this.fireAnimationEvent('table-player-badge-clean', playerBadge)
  this.fireAnimationEvent('table-open-cards-open', openCardsInfo)

  if (showHandStrength) {
    this.fireAnimationEvent('table-player-hand-strength-show', handStrengthInfo)
  } else {
    this.fireAnimationEvent('table-player-hand-strength-hide', hideHandStrength)
  }

}

export default {
  responseHandlers: [{
    triggerAction: 'RoundResponse',
    processMethod: processRoundDetails
  }]
}
