import { RoomHandler } from '../../connector'
import { DEALER_CARDS_REQUEST } from '../sfs-connector-methods'
import { Sentry } from '@services'

function getCardRank(rank: string) {
  if (rank === 'one') return '1'
  else if (rank === 'two') return '2'
  else if (rank === 'three') return '3'
  else if (rank === 'four') return '4'
  else if (rank === 'five') return '5'
  else if (rank === 'six') return '6'
  else if (rank === 'seven') return '7'
  else if (rank === 'eight') return '8'
  else if (rank === 'nine') return '9'
  else if (rank === 'ten') return '10'
  else if (rank === 'jack') return 'J'
  else if (rank === 'queen') return 'Q'
  else if (rank === 'king') return 'K'
  else if (rank === 'ace') return 'A'
  else {
    Sentry.log(`Not found rank in DealerCardsDetail: ${JSON.stringify({ rank })}`)
    return null
  }
}

function getCardSuit(this: RoomHandler, suit: string) {
  if (suit === 'hearts') return 'H'
  else if (suit === 'spades') return 'S'
  else if (suit === 'clubs') return 'C'
  else if (suit === 'diamonds') return 'D'
  else {
    Sentry.log(`Not found suit in DealerCardsDetail: ${JSON.stringify({ suit })}`)
    return null
  }
}

function getFormattedCards(this: RoomHandler, cards: any) {
  const result = []

  cards.forEach((item) => {
    const suit = item.suit.toLowerCase()
    const rank = item.value.toLowerCase()
    const cardSuit = getCardSuit.call(this, suit)
    const cardRank = getCardRank.call(this, rank)
    result.push(cardRank + cardSuit)
  })

  return result
}
function getOpenCardsInfo(this: RoomHandler, response: any) {
  const cards = []

  if (response.gameInitResponseData) {
    const ritCardsArr = Object.values(response.gameInitResponseData.dealerCardsRit).flat()
    const nonRitCardsArr = Object.values(response.gameInitResponseData.dealerCards).flat()
    const ritCards = getFormattedCards.call(this, ritCardsArr)
    const nonRitCards = getFormattedCards.call(this, nonRitCardsArr)

    if (nonRitCards) {
      cards.push(...nonRitCards)
      const cardsString = cards.join(',')
      if (nonRitCards.length === 5) {
        ritCards.forEach((ritCard) => {
          if (cardsString.includes(ritCard)) {
            cards.push(null)
          } else {
            cards.push(ritCard)
          }
        })
      }
    }
  }

  return cards
}

async function processDealerCardsDetails(this:RoomHandler, response) {
  const gameState: any = { }
  const playerBadge: any = { }
  const advanceAction: any = { }

  const flopState = 'postFlop'
  const hideAdvanceActions = this.parseBool(response.hideAdvanceActions)
  const openCardsInfo = getOpenCardsInfo.call(this, response)

  gameState.flopState = flopState
  gameState.openCards = openCardsInfo.openCards
  gameState.currentBetAmount = 0
  gameState.timestamp = null

  playerBadge.isNextRound = true
  playerBadge.gameHandId = this.parseInt(response.playGroupId)
  playerBadge.timestamp = response.timestamp

  advanceAction.timestamp = response.timestamp

  // Data event
  this.fireDataEvent('table-reveal-cards', gameState)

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
    triggerAction: DEALER_CARDS_REQUEST,
    processMethod: processDealerCardsDetails
  }]
}
