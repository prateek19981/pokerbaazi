import { RoomHandler } from '../../connector'
import { HOLE_CARDS_REQUEST } from '../sfs-connector-methods'
import { Sentry } from '../../../sentry'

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
    Sentry.log(`Not found rank in StartGameResponse: ${JSON.stringify({ rank })}`)
    return null
  }
}

function getCardSuit(suit: string) {
  if (suit === 'hearts') return 'H'
  else if (suit === 'spades') return 'S'
  else if (suit === 'clubs') return 'C'
  else if (suit === 'diamonds') return 'D'
  else {
    Sentry.log(`Not found suit in StartGameResponse: ${JSON.stringify({ suit })}`)
    return null
  }
}

function getFormattedCards(this:RoomHandler, holeCards: any) {
  const result = []

  holeCards.forEach((item) => {
    const suit = item.suit.toLowerCase()
    const rank = item.value.toLowerCase()
    const cardSuit = getCardSuit(suit)
    const cardRank = getCardRank(rank)
    result.push(cardRank + cardSuit)
  })
  return result
}

function getCurrentUserSeatId(this:RoomHandler, response:any) {
  const user = this.userList.find(_user => _user.username === response.whoseTurn)
  return user.seatId

}

function getDealCardsInfo(this: RoomHandler, response: any) {
  const result = { userSeats: [], userCards: [], userSeatId: -1, timestamp: 0 }

  const userCards = response.holeCards
  const userSeatId = getCurrentUserSeatId.call(this, response)

  result.userCards = userCards?.length ? getFormattedCards.call(this, userCards) : []

  result.userSeatId = userSeatId // to be derived from userList in sfs
  result.userSeats = this.userList // to be derived from userList in sfs
  result.timestamp = response.timestamp

  return result
}

async function processHoleCardsDetails(this: RoomHandler, params) {
  const dealCards = getDealCardsInfo.call(this, params)

  this.fireAnimationEvent('table-deal-cards-deal-cards', dealCards)
}

export default {
  responseHandlers: [
    {
      triggerAction: HOLE_CARDS_REQUEST,
      processMethod: processHoleCardsDetails,
    },
  ],
}
