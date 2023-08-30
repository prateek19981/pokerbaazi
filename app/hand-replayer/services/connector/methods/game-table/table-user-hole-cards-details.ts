import cloneDeep from 'lodash/cloneDeep'
import { GAME_ID, NUMBER_OF_CARDS } from '../../../../constants'

import { Logger } from '../../../../utils'
import { Connector } from '../../connector'
import { HOLE_CARDS_REQUEST } from '../connector-methods'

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

function getCardSuit(suit: string) {
  if (suit === 'hearts') return 'H'
  else if (suit === 'spades') return 'S'
  else if (suit === 'clubs') return 'C'
  else if (suit === 'diamonds') return 'D'
  else {
    return ''
  }
}

function getFormattedCards(this: Connector, holeCards: any) {
  const result: any = []

  holeCards.forEach((item: any) => {
    const suit = item.suit.toLowerCase()
    const rank = item.value.toLowerCase()
    const cardSuit = getCardSuit(suit)
    const cardRank = getCardRank(rank)
    result.push(cardRank + cardSuit)
  })
  return result
}

function getGameNumberOfCards(this: Connector) {
  const gameId = this.parseInt(this.roomProperties.gameId)

  let gameNumberOfCards = NUMBER_OF_CARDS.HOLD_EM
  if (gameId === GAME_ID.SUPER_HOLD_EM) gameNumberOfCards = NUMBER_OF_CARDS.SUPER_HOLD_EM
  if (gameId === GAME_ID.PLO_4) gameNumberOfCards = NUMBER_OF_CARDS.PLO_4
  if (gameId === GAME_ID.PLO_5) gameNumberOfCards = NUMBER_OF_CARDS.PLO_5
  if (gameId === GAME_ID.PLO_6) gameNumberOfCards = NUMBER_OF_CARDS.PLO_6

  return gameNumberOfCards
}

function getCurrentUserSeatId(this: Connector) {
  const user = this.userList.find((_user) => _user.username === this.currentUser)
  return user?.seatId ?? -1
}

function getDealCardsInfo(this: Connector, response: any) {
  const result: any = { userSeats: [], userCards: [], userSeatId: -1, timestamp: 0 }
  const userCards = response.holeCards
  const userSeatId = getCurrentUserSeatId.call(this)
  const gameNumberOfCards = getGameNumberOfCards.call(this)
  this.userList.forEach((user) => {
    if (user.username === this.currentUser) {
      user.cards = getFormattedCards.call(this, userCards)
    } else {
      user.cards = user.state === 'fold' ? [] : new Array(gameNumberOfCards).fill('CB')
    }
  })

  result.userCards = userCards?.length ? getFormattedCards.call(this, userCards) : []

  result.userSeatId = userSeatId // to be derived from userList in sfs
  result.userSeats = cloneDeep(this.userList) // to be derived from userList in sfs
  result.timestamp = response.timestamp

  return result
}

async function processHoleCardsDetails(this: Connector, params: any, animate: boolean) {
  try {
    const dealCards = getDealCardsInfo.call(this, params)
    this.fireAnimationEvent('table-deal-cards-deal-cards', dealCards, animate)
  } catch (err) {
    Logger.error('Error in Hole Cards', err)
  }
}

const holeCards = {
  responseHandlers: [
    {
      triggerAction: HOLE_CARDS_REQUEST,
      processMethod: processHoleCardsDetails,
    },
  ],
}

export default holeCards
