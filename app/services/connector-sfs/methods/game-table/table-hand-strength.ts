import { HAND_STRENGTH_REQUEST } from '../sfs-connector-methods'
import { RoomHandler } from '../../connector'
import { HAND_RANK } from '../../constants'
import { Sentry } from '@baazi-games/rn-services-sentry'

function getHandRank(this: RoomHandler, handRank) {
  return HAND_RANK[handRank]
}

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
    Sentry.log(`Not found rank in TableHandStrength: ${JSON.stringify({ rank })}`)
    return null
  }
}

function getCardSuit(this: RoomHandler, suit: string) {
  if (suit === 'hearts') return 'H'
  else if (suit === 'spades') return 'S'
  else if (suit === 'clubs') return 'C'
  else if (suit === 'diamonds') return 'D'
  else {
    Sentry.log(`Not found suit in TableHandStrength: ${JSON.stringify({ suit })}`)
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

function getHandStrengthInfo(this: RoomHandler, response) {
  const result = { handStrength: null, timestamp: null }
  if (response.userBestHand?.handRank) {
    result.handStrength = getHandRank.call(this, response.userBestHand.handRank)
    result.timestamp = response.timestamp
  }
  return result
}

function getUserBestHandInfo(this: RoomHandler, response) {
  const result = { bestHandCards: [], timestamp: null }
  if (response.userBestHand?.bestHandCards) {
    result.bestHandCards = getFormattedCards.call(this, response.userBestHand?.bestHandCards)
  }
  return result
}

async function processHandStrengthInfo(this: RoomHandler, response) {
  const handStrengthInfo = getHandStrengthInfo.call(this, response)
  const userBestHandInfo = getUserBestHandInfo.call(this, response)
  if (handStrengthInfo.handStrength) {
    this.gameState.setState({ handStrength: handStrengthInfo })
    this.fireAnimationEvent('table-player-hand-strength-meter-show', handStrengthInfo)
  }
  if (userBestHandInfo.bestHandCards) {
    this.fireAnimationEvent('table-player-highlight-cards', userBestHandInfo)
  }
}

export default {
  responseHandlers: [
    {
      triggerAction: HAND_STRENGTH_REQUEST,
      processMethod: processHandStrengthInfo,
    },
  ],
}
