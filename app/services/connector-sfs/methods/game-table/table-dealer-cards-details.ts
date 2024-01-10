import { ErrorHandler } from '@services'
import { RoomHandler } from '../../connector'
import { TABLE_EVENT } from '../sfs-connector-methods'
import { FLOP_STATE } from '@constants'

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
    ErrorHandler.log(`Not found rank in DealerCardsDetail: ${JSON.stringify({ rank })}`)
    return null
  }
}

function getCardSuit(this: RoomHandler, suit: string) {
  if (suit === 'hearts') return 'H'
  else if (suit === 'spades') return 'S'
  else if (suit === 'clubs') return 'C'
  else if (suit === 'diamonds') return 'D'
  else {
    ErrorHandler.log(`Not found suit in DealerCardsDetail: ${JSON.stringify({ suit })}`)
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
function getRitCards(this:RoomHandler, cards) {
  const ritCardsArr = Object.values(cards).flat()
  let result = getFormattedCards.call(this, ritCardsArr)
  if (Object.keys(cards).length === 1 && cards['RIVER']) {
    // For turn
    result = [null, null, null, null, ...result]
  } else if (
    (Object.keys(cards).length === 1 && cards['TURN']) ||
    (Object.keys(cards).length === 2 && cards['TURN'] && cards['RIVER'])
  ) {
    // For turn and river
    result = [null, null, null, ...result]
  }
  return result
}

function getOpenCardsInfo(this: RoomHandler, response: any) {
  const result = { openCards: [], timestamp: 0, handStrength: null }

  const nonRitCardsArr = Object.values(response?.dealerCards).flat()
  const ritCards = getRitCards.call(this, response?.dealerCardsRit)
  const nonRitCards = getFormattedCards.call(this, nonRitCardsArr)

  if (nonRitCards) {
    result.openCards.push(...nonRitCards)
    const cardsString = result.openCards.join(',')
    if (nonRitCards.length === 5) {
      ritCards.forEach((ritCard) => {
        if (cardsString.includes(ritCard)) {
          result.openCards.push(null)
        } else {
          result.openCards.push(ritCard)
        }
      })
    }
  }

  result.timestamp = response?.timestamp

  return result
}

async function processDealerCardsDetails(this:RoomHandler, response) {
  const gameState: any = {}
  const playerBadge: any = {}
  const advanceAction: any = {}

  const flopState = FLOP_STATE.POST_FLOP
  const openCardsInfo = getOpenCardsInfo.call(this, response)
  gameState.flopState = flopState
  gameState.openCards = openCardsInfo.cards
  gameState.currentBetAmount = 0
  gameState.timestamp = null

  playerBadge.isNextRound = true
  playerBadge.gameHandId = this.parseInt(response?.gameHandId)
  playerBadge.timestamp = response?.timestamp

  advanceAction.timestamp = response?.timestamp

  // Data event
  this.gameState.setState(gameState)

  // Animation events
  this.fireAnimationEvent('table-player-clean', playerBadge)
  this.fireAnimationEvent('table-open-cards-open', openCardsInfo)

  // this.fireAnimationEvent('table-player-advance-action-hide', advanceAction)

  this.fireAnimationEvent('table-player-advance-action-reset-checkbox', advanceAction)
}

export default {
  responseHandlers: [{
    triggerAction: TABLE_EVENT.DEALER_CARDS,
    processMethod: processDealerCardsDetails
  }]
}
