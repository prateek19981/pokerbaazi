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

function getHandStrengthInfo(this: TableConnector, response: any) {
  const source = response.classObj

  const result: any = { }

  if (this.parseBool(source.handStrength)) {
    result.handStrength = this.parseString(source.handStrength)
  }

  result.timestamp = source.timestamp

  return result
}

// function getOpenCardsInfo(this: TableConnector, response: any) {
//   const source = response.classObj
//   const result = { openCards: [], isRITRound: false, roundName: null, timestamp: 0 }
//
//   const isRITRound = this.parseBool(source.runItTwice)
//   const roundName = this.parseString(source.roundName)
//
//   if (isRITRound) {
//     result.openCards = getFormattedCards.call(this, this.parseString(source.dealerCardsRit || ''))
//   } else {
//     result.openCards = getFormattedCards.call(this, this.parseString(source.dealerCards || ''))
//   }
//
//   result.isRITRound = isRITRound
//   result.roundName = roundName
//   result.timestamp = source.timestamp
//
//   return result
// }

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

function processRoundDetails(this: TableConnector, response: any) {
  const source = response.classObj
  const gameState: any = { }
  const playerBadge: any = { }

  const handStrengthInfo = getHandStrengthInfo.call(this, response)
  const openCardsInfo = getOpenCardsInfo.call(this, response)
  const showHandStrength = this.parseBool(source.dealerBestCards) && this.parseBool(source.userBestCards)
  const flopState = 'postFlop'

  gameState.flopState = flopState
  gameState.openCards = openCardsInfo.openCards
  gameState.handStrength = handStrengthInfo.handStrength
  gameState.currentBetAmount = 0
  gameState.timestamp = null

  playerBadge.isNextRound = true
  playerBadge.timestamp = response.classObj.timestamp

  // Data event
  this.fireDataEvent('table-reveal-cards', gameState)

  // Animation events
  this.fireAnimationEvent('table-player-badge-clean', playerBadge)
  this.fireAnimationEvent('table-open-cards-open', openCardsInfo)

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
