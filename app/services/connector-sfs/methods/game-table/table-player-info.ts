import cloneDeep from 'lodash/cloneDeep'
import { GAME_ID, NUMBER_OF_CARDS } from '@constants'

import { PLAYER_INFO_REQUEST } from '../sfs-connector-methods'
import { RoomHandler } from '../../connector'
import { Sentry } from '../../../sentry'
import { Logger } from '@baazi-games/rn-services-logger'
import { sfsLoginDetails } from '../../sfs-login-details'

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
    Sentry.log(`Not found rank in Player Info: ${JSON.stringify({ rank })}`)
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

function getGameNumberOfCards(this:RoomHandler) {
  const gameId = this.parseInt(this.roomProperties.gameId)

  let gameNumberOfCards = NUMBER_OF_CARDS.HOLD_EM
  if (gameId === GAME_ID.PLO_4) gameNumberOfCards = NUMBER_OF_CARDS.PLO_4
  if (gameId === GAME_ID.PLO_5) gameNumberOfCards = NUMBER_OF_CARDS.PLO_5
  if (gameId === GAME_ID.PLO_6) gameNumberOfCards = NUMBER_OF_CARDS.PLO_6

  return gameNumberOfCards

}

function getCurrentUserSeatId(this:RoomHandler) {
  const user = this.userList.find(_user => _user.username === sfsLoginDetails.username)
  return user.seatId

}

function getDealCardsInfo(this: RoomHandler, response: any) {
  const result = { userSeats: [], userCards: [], userSeatId: -1, timestamp: 0 }

  const userCards = response.playerCards
  const userSeatId = getCurrentUserSeatId.call(this, response)
  const gameNumberOfCards = getGameNumberOfCards.call(this)
  this.userList.forEach(user => {
    if (user.username === sfsLoginDetails.username) {
      user.cards = getFormattedCards.call(this, userCards)
    } else {
      user.cards = ['fold', 'sitOut', 'waitingForBlinds', 'reserved', 'disconnected'].includes(user.state) ? [] : new Array(gameNumberOfCards).fill('CB')
    }
  })

  result.userCards = userCards?.length ? getFormattedCards.call(this, userCards) : []

  result.userSeatId = userSeatId // to be derived from userList in sfs
  result.userSeats = cloneDeep(this.userList) // to be derived from userList in sfs
  result.timestamp = response.timestamp

  return result
}

function getUserExtraTimer(this: RoomHandler, params:any) {
  if (params?.extraHandTime >= 0) {
    return params?.extraHandTime
  }
  return null
}

async function processPlayerInfo(this: RoomHandler, params) {
  try {
    const extraTime: any = { }
    const dealCards = getDealCardsInfo.call(this, params)

    extraTime.availableExtraTime = getUserExtraTimer.call(this, params)
    extraTime.timestamp = null

    if (extraTime.availableExtraTime >= 0) {
      this.fireAnimationEvent('table-player-extra-timer-show', extraTime)
    } else {
      this.fireAnimationEvent('table-player-extra-timer-hide', extraTime)
    }

    this.fireAnimationEvent('table-deal-cards-deal-cards', dealCards)
  } catch (err) {
    Logger.error('Error in Hole Cards', err)
  }
}

export default {
  responseHandlers: [
    {
      triggerAction: PLAYER_INFO_REQUEST,
      processMethod: processPlayerInfo,
    },
  ],
}
