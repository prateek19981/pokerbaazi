import { ErrorHandler, TableConnector } from '@services'
import { CARD_SUITS, FLOP_STATE } from '@constants'

function getCardRank(this: TableConnector, rank: string) {
  if (rank === '11') return 'J'
  else if (rank === '12') return 'Q'
  else if (rank === '13') return 'K'
  else if (rank === '14') return 'A'
  else {
    ErrorHandler.log(`Not found rank in RoundResponse: ${JSON.stringify({ rank })}`)
    return null
  }
}

function getCardSuit(this: TableConnector, suit: string) {
  if (suit === CARD_SUITS.HEART) return 'H'
  else if (suit === CARD_SUITS.SPADE) return 'S'
  else if (suit === CARD_SUITS.CLUB) return 'C'
  else if (suit === CARD_SUITS.DIAMOND) return 'D'
  else {
    ErrorHandler.log(`Not found suit in RoundResponse: ${JSON.stringify({ suit })}`)
    return null
  }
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
  const result = { openCards: [], timestamp: 0, handStrength: null }

  if (!source) {
    return result
  }

  const dealerCards = this.parseString(source.dealerCards || '')
  const dealerCardsRit = this.parseString(source.dealerCardsRit || '')

  const nonRitCards = dealerCards ? getFormattedCards.call(this, dealerCards) : []
  const ritCards = dealerCardsRit ? getFormattedCards.call(this, dealerCardsRit) : []

  const showHandStrength = this.parseBool(source.dealerBestCards) && this.parseBool(source.userBestCards)

  if (showHandStrength && this.parseBool(source.handStrength)) {
    result.handStrength = this.parseString(source.handStrength)
  }

  if (nonRitCards) {
    result.openCards.push(...nonRitCards)
    const cardsString = result.openCards.join(',')

    if (nonRitCards.length === 5) {
      ritCards.forEach((ritCard, index) => {
        if (cardsString.includes(ritCard)) {
          result.openCards.push(null)
        } else {
          result.openCards.push(ritCard)
        }
      })
    }

  }

  result.timestamp = source.timestamp

  return result
}

function processRoundDetails(this: TableConnector, response: any) {
  const source = response.classObj

  const gameState: any = { }
  const playerBadge: any = { }
  const advanceAction: any = { }

  const flopState = FLOP_STATE.POST_FLOP
  const hideAdvanceActions = this.parseBool(source.hideAdvanceActions)
  const openCardsInfo = getOpenCardsInfo.call(this, response)

  gameState.flopState = flopState
  gameState.openCards = openCardsInfo.openCards
  gameState.currentBetAmount = 0
  gameState.timestamp = null

  playerBadge.isNextRound = true
  playerBadge.gameHandId = this.parseInt(source.playGroupId)
  playerBadge.timestamp = source.timestamp

  advanceAction.timestamp = source.timestamp

  // Data event
  this.gameState.setState(gameState)

  // Animation events
  this.fireAnimationEvent('table-player-clean', playerBadge)
  this.fireAnimationEvent('table-open-cards-open', openCardsInfo)

  if (hideAdvanceActions) {
    this.fireAnimationEvent('table-player-advance-action-hide', advanceAction)
  }

  this.fireAnimationEvent('table-player-advance-action-reset-checkbox', advanceAction)

}

export default {
  responseHandlers: [{
    triggerAction: 'RoundResponse',
    processMethod: processRoundDetails
  }]
}
