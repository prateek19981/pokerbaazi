import { Connector } from '../../connector'
import { SHOW_HOLE_CARDS_REQUEST } from '../connector-methods'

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
    return ''
  }
}

function getCardSuit(this: Connector, suit: string) {
  if (suit === 'hearts') return 'H'
  else if (suit === 'spades') return 'S'
  else if (suit === 'clubs') return 'C'
  else if (suit === 'diamonds') return 'D'
  else {
    return ''
  }
}

function getFormattedCards(this: Connector, cards: any) {
  const result: any = []

  cards.forEach((item: any) => {
    const suit = item.suit.toLowerCase()
    const rank = item.value.toLowerCase()
    const cardSuit = getCardSuit.call(this, suit)
    const cardRank = getCardRank.call(this, rank)
    result.push(cardRank + cardSuit)
  })

  return result
}

function getShowUserCards(this: Connector, response: any) {
  const result: any = { gameHandId: 0, userCards: [], timestamp: 0 }

  if (response.userCardListMap) {
    const userCardsInfo = response.userCardListMap
    const seatIdArr = Object.keys(userCardsInfo)
    seatIdArr.forEach((_seatId) => {
      const cards = getFormattedCards.call(this, userCardsInfo[_seatId])
      const seatId = this.parseInt(_seatId) - 1
      result.userCards.push({ cards, seatId })
    })
  }
  result.gameHandId = this.parseInt(this.gameHandId)
  result.timestamp = response.timestamp

  return result
}
async function processShowHoleCards(this: Connector, response: any, animate: boolean) {
  const showCards = getShowUserCards.call(this, response)

  if (showCards.userCards?.length) {
    this.fireAnimationEvent('table-deal-cards-open-cards', showCards, animate)
  }
}

const showHoleCards = {
  responseHandlers: [
    {
      triggerAction: SHOW_HOLE_CARDS_REQUEST,
      processMethod: processShowHoleCards,
    },
  ],
}

export default showHoleCards
