import { ErrorHandler } from '@services'
import { TABLE_EVENT } from '../sfs-connector-methods'
import { RoomHandler } from '../../connector'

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

function getOpenCardsInfo(this: RoomHandler, response: any) {
  const result = { openCards: [], timestamp: 0, handStrength: null }

  const rabbitCardsArr = Object.values(response.rabbitRunCards).flat()
  const rabbitCards = getFormattedCards.call(this, rabbitCardsArr)

  if (rabbitCards) {
    result.openCards.push(...rabbitCards)
    const cardsString = result.openCards.join(',')
    if (rabbitCards.length > 5) {
      rabbitCards.forEach((ritCard) => {
        if (cardsString.includes(ritCard)) {
          result.openCards.push(null)
        } else {
          result.openCards.push(ritCard)
        }
      })
    }
  }

  result.timestamp = response.timestamp

  return result
}

async function processRabbitRunRequest(this: RoomHandler, response: any) {
  const openCardsInfo = getOpenCardsInfo.call(this, response)
  if (!response.isClientRequest) {
    this.fireAnimationEvent('table-rabbit-run-cards', openCardsInfo)
  }
}

async function rabbitRunRequest(this: RoomHandler) {
  this.sendExtensionRequest(TABLE_EVENT.RABBIT, null, this.room)
}

export default {
  requestMethod: rabbitRunRequest,
  responseHandlers: [
    {
      triggerAction: TABLE_EVENT.RABBIT,
      processMethod: processRabbitRunRequest,
    },
  ],
}
