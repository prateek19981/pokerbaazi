import cloneDeep from 'lodash/cloneDeep'

import { ErrorHandler } from '@services'
import { CURRENT_SEAT_STATE, FLOP_STATE, GAME_ID, NUMBER_OF_CARDS, USER_STATE } from '@constants'

import { RoomHandler } from '../../connector'
import { TABLE_EVENT } from '../sfs-connector-methods'
import { sfsLoginDetails } from '../../sfs-login-details'

function getUserStateInfo(this: RoomHandler, params: any) {
  const result = { isFolded: false, isSitOut: false }

  if (params.seatInfoRsponseData) {
    const userList = this.userList
    const user = userList.find((_user) => _user.username === sfsLoginDetails.username)

    if (user) {
      if (user.state === USER_STATE.SITOUT) {
        result.isSitOut = true
      }
      if (user.state === USER_STATE.FOLD) {
        result.isFolded = true
      }
    }
  }

  return result
}
function getGameStateInfo(this: RoomHandler, params) {
  const gameId = this.parseInt(this.roomProperties.gameId)

  const currentUser = this.userList.filter((user) => user.username === sfsLoginDetails.username)
  const userSeatId = currentUser[0] ? currentUser[0].seatId : -1
  const userSeated = !!currentUser[0] && !(currentUser[0]?.state === USER_STATE.RESERVED)
  const userInGame = !!currentUser[0] && !(currentUser[0]?.state === USER_STATE.RESERVED || currentUser[0]?.state === USER_STATE.SITOUT)

  return {
    handStrength: null,
    flopState: FLOP_STATE.PRE_FLOP,
    userSeated: this.parseBool(userSeated),
    userInGame: this.parseBool(userInGame),
    userSeatId: this.parseInt(userSeatId),
    gameBigBlind: this.parseInt(this.roomProperties.bigBlind),
    gameSmallBlind: this.parseInt(this.roomProperties.smallBlind),
    anteAmount: this.parseInt(this.roomProperties.ante),
    // In case of zoom
    isAutoSitout: false,
    // gameName: this.parseString(source.tournamentName),
    gameHandId: this.parseInt(params.gameHandId),
    // isProgressiveBounty,
    gameId,
  }
}

function getDealerSeatIdInfo(this: RoomHandler, params: any) {
  return params.dealerSeatId - 1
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
    ErrorHandler.log(`Not found rank in Player Info: ${JSON.stringify({ rank })}`)
    return null
  }
}

function getCardSuit(suit: string) {
  if (suit === 'hearts') return 'H'
  else if (suit === 'spades') return 'S'
  else if (suit === 'clubs') return 'C'
  else if (suit === 'diamonds') return 'D'
  else {
    ErrorHandler.log(`Not found suit in StartGameResponse: ${JSON.stringify({ suit })}`)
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
  if (gameId === GAME_ID.SUPER_HOLD_EM) gameNumberOfCards = NUMBER_OF_CARDS.SUPER_HOLD_EM

  return gameNumberOfCards

}

function getCurrentUser(this:RoomHandler) {
  return this.userList.find(_user => _user.username === sfsLoginDetails.username)

}

function getDealCardsInfo(this: RoomHandler, response: any) {
  const result = { userSeats: [], userCards: [], userSeatId: -1, timestamp: 0, dealCards: false }

  const userCards = response.playerCards ?? []
  const currentUser = getCurrentUser.call(this, response)
  const userSeatId = currentUser?.seatId ?? -1
  if (userSeatId === -1 || ['sitOut', 'waitingForBlinds'].includes(currentUser?.state)) {
    const gameNumberOfCards = getGameNumberOfCards.call(this)
    this.userList.forEach(user => {
      if (user.username === sfsLoginDetails.username) {
        user.cards = getFormattedCards.call(this, userCards)
      } else {
        user.cards = ['fold', 'sitOut', 'waitingForBlinds', 'reserved', 'disconnected', 'disconnectedNotPlaying'].includes(user.state) ? [] : new Array(gameNumberOfCards).fill('CB')
      }
    })

    result.userCards = userCards?.length ? getFormattedCards.call(this, userCards) : []

    result.userSeatId = userSeatId // to be derived from userList in sfs
    result.dealCards = userSeatId === -1 || ['sitOut', 'waitingForBlinds'].includes(currentUser?.state)
    result.userSeats = cloneDeep(this.userList) // to be derived from userList in sfs
    result.timestamp = response.timestamp
  }
  return result
}

async function processGameStartDetails(this: RoomHandler, params) {
  try {
    const gameState: any = {}
    const dealerState: any = {}
    const userSeatedState: any = {}
    // const hideState: any = { }
    const dealCardsInfo = getDealCardsInfo.call(this, params)

    const {
      userSeated,
      userInGame,
      userSeatId,
      flopState,
      gameLevel,
      handStrength,
      sitOutNextHand,
      isAutoSitout,
    } = getGameStateInfo.call(this, params)
    const { isFolded, isSitOut } = getUserStateInfo.call(this, params)

    const dealSeatId = getDealerSeatIdInfo.call(this, params)

    const userSeats = cloneDeep(this.userList)

    const seatInfo = {
      seats: userSeats.filter((user) => user.state !== CURRENT_SEAT_STATE.RESERVED),
      gameHandId: params.gameHandId,
      timestamp: params.timestamp,
      reservedSeatsIds: userSeats.filter((user) => user.state === CURRENT_SEAT_STATE.RESERVED)?.map((user) => user.seatId) || [],
    }

    // const reJoinState = { isAutoSitout, timestamp: null }

    gameState.userSeatId = userSeatId
    gameState.userSeated = userSeated
    gameState.userInGame = userInGame
    gameState.isFolded = isFolded
    gameState.isSitOut = isSitOut
    gameState.flopState = flopState
    // gameState.gameTotalPotAmount = gameTotalPotAmount
    gameState.userSeats = userSeats
    gameState.sitOutNextHand = sitOutNextHand
    gameState.gameLevel = gameLevel
    gameState.handStrength = handStrength
    gameState.timestamp = null
    gameState.isChatBlocked = false
    gameState.isAutoSitout = isAutoSitout
    gameState.isHandFinished = false

    dealerState.dealSeatId = dealSeatId
    dealerState.timestamp = params.timestamp

    userSeatedState.userSeated = userSeated

    this.gameState.setState(gameState)
    this.fireAnimationEvent('table-dealer-show', dealerState)
    this.fireAnimationEvent('table-player-init', seatInfo)
    this.fireAnimationEvent('table-get-latest-vpip', { seats: seatInfo.seats })

    // If current user is seating on table
    // firing deal cards when we get table player info event
    if (dealCardsInfo.dealCards) {
      this.fireAnimationEvent('table-deal-cards-deal-cards', dealCardsInfo)
    }

  } catch (err) {
    console.error('Error in start details', err)
  }
}

export default {
  responseHandlers: [
    {
      triggerAction: TABLE_EVENT.GAME_START,
      processMethod: processGameStartDetails,
    },
  ],
}
