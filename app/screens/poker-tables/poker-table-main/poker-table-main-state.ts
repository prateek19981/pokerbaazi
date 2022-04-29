import cloneDeep from 'lodash/cloneDeep'

import { Logger } from '@services'

import { PokerTableState } from './poker-table-main-state.props'

const state: PokerTableState = {

  gameId: 2,

  gameTitle: null,

  userInGame: false,

  userSeated: false,

  userSeats: [],

  userSeatId: null,

  gameSmallBlind: null,

  gameName: '',

  anteAmount: 0,

  gameBigBlind: null,

  userStake: null,

  isSitOut: false,

  isFolded: false,

  flopState: null,

  currentBetAmount: 0,

  userNotes: [],

  gameTotalPotAmount: null,

  gameNumberOfSeats: 0,

  isTourney: false,

  isAutoSitout: false,

  gameNumberOfCards: null,

  gameAntiBankingTime: null,

  openCards: [],

  turnSeatId: null,

  sitOutNextHand: null,

  gameReBuyAllowed: false,

  gameAutoReBuyAllowed: false,

  gameAutoDoubleReBuyAllowed: false,

  gameAutoAddOnAllowed: false,

  gameOptionAutoDoubleReBuyChecked: false,

  gameOptionAutoReBuyChecked: false,

  gameOptionAutoAddOnChecked: false,

  gameOptionStraddleChecked: false,

  gameOptionRitChecked: false,

  gameRitAllowed: false,

  gameStraddleAllowed: false,

  gameAnonymous: false,

  reserveSeatTimer: null,

  reservedSeatId: null,

  reserveSeatMessage: null,

  isTopUpAllowed: false,

  topUpAvailabilityMessage: null,

  topUpMessageStatus: null,

  tourneyId: null,

  gameType: null,

  gameMinBuyIn: null,

  gameMaxBuyIn: null,

  gameTourneyStakeDetails: [],

  isProgressiveBounty: false,

  isPrivateTable: false,

  chatMessages: [],

  isFinalGame: false,

  isBuyInOpen: false,

  isPracticeGame: false,

  gameHandId: null,

  lastGameResetHandId: null,

  tableThemeId: 0,

  finalTableThemeId: 0,

  isDealMaking: false,

  isSng: false,

  isFreeRollTourney: false,

  isChatBlocked: false,

  isZoomGame: false,

  isJoinSimilarTableAllowed: false,

  maxTablesPerUser: 0
}

type RoomID = number | string

const gameState: PokerTableState | ObjectType = { }

const playerUserNotes = { }

function updatePlayerUserNotes(params) {
  Object.keys(params).forEach(key => {
    playerUserNotes[key] = params[key]
  })
}

function setState (roomId: RoomID, params: any) {

  if (params) {
    Object.keys(params).forEach(key => {

      if (gameState[roomId]) {
        if (key in gameState[roomId]) {
          gameState[roomId][key] = params[key]
        } else {
          // Logger.warn('Field not in the game state', key)
        }
      } else {
        // Logger.warn(`Game state at ${roomId} is undefined`)
      }

    })
  }
}

function initializeState (roomId: RoomID) {
  Logger.log('PokerTableView - Initializing game state for roomId: ', roomId)
  gameState[roomId] = cloneDeep(state)
}

function resetGameState (roomId: RoomID) {
  delete gameState[roomId]
  Logger.log('PokerTableView - Removing game state for roomId: ', roomId)
}

function replaceZoomGameState(previousRoomId:RoomID, roomId:RoomID) {
  if (gameState[previousRoomId]) {
    Logger.log(`Previous room state - ${JSON.stringify(gameState[previousRoomId])}`)
    const reInitialize = {
      flopState: null,
      currentBetAmount: 0,
      userNotes: [],
      gameTotalPotAmount: null,
      openCards: [],
      turnSeatId: null,
      chatMessages: [],
      userSeats: []
    }
    gameState[roomId] = gameState[previousRoomId]
    setState(roomId, reInitialize)

    Logger.log(`Current room state - ${JSON.stringify(gameState[roomId])}`)

    gameState[previousRoomId] = undefined
    delete gameState[previousRoomId]
  }
}

export function useGameState (roomId?: RoomID) {

  function updateGameState(roomId: RoomID, event: string, params: any) {

    setState(roomId, params)

    Logger.log(`Data events - ${event}`, JSON.stringify(params))

    if (event === 'table-bet-chips') {
      Logger.error('useGameState 1', roomId, gameState[roomId].userSeatId, params.betChipsInfo)
      if (params.betChipsInfo) {
        const user = params.betChipsInfo.find(user => user.seatId === gameState[roomId].userSeatId)
        Logger.error('useGameState 2', user)

        if (user) { gameState[roomId].currentBetAmount = user.amount }

        params.betChipsInfo.forEach(user => {
          const userIndex = gameState[roomId].userSeats.findIndex(userInfo => userInfo.seatId === user.seatId)
          if (userIndex >= 0) {
            gameState[roomId].userSeats[userIndex].stake = user.balance
          }
        })

      }
    }

    else if (event === 'table-join-seat') {
      gameState[roomId].userSeats.push(params.joinSeat)
      gameState[roomId].userNotes = [...gameState[roomId].userNotes, ...params.joinSeat.userNotes]
    }

    else if (event === 'table-free-seat') {
      const userPosition = gameState[roomId].userSeats.findIndex(user => user.seatId === params.seatId)
      userPosition >= 0 && gameState[roomId].userSeats.splice(userPosition, 1)
    }

    else if (event === 'table-reset') {
      const userSeatIndex = gameState[roomId].userInGame ? gameState[roomId].userSeats.findIndex(
        user =>
          user.seatId === gameState[roomId].userSeatId
      ) : -1

      if (userSeatIndex >= 0) {
        gameState[roomId].userSeats[userSeatIndex].cards = []
      }
    }

    // else if (event === 'table-update-tourney-blinds') {
    //   gameState[roomId].gameSmallBlind = params.gameSmallBlind
    //   gameState[roomId].gameBigBlind = params.gameBigBlind
    // }

    else if (event === 'table-user-sit-out') {
      if (params.status === 'sitOut') {
        const userIndex = gameState[roomId].userSeats.findIndex(seat => seat.seatId === params.seatId)
        if (userIndex >= 0) {
          gameState[roomId].userSeats[userIndex].cards = []
        }
      }
    }

    else if (event === 'table-final-table') {
      gameState[roomId].isFinalGame = true
    }

    else if (event === 'table-update-user-notes') {
      updatePlayerUserNotes(params)
    }
    // Updating in case of zoom games
    else if (event === 'table-update-auto-sitout-status') {
      gameState[roomId].isAutoSitout = params.isAutoSitout
    }

    else if (event === 'table-update-seat') {
      if (params.seats) {
        params.seats.forEach(user => {
          const userIndex = gameState[roomId].userSeats.findIndex(userInfo => userInfo.seatId === user.seatId)
          if (userIndex >= 0) {
            gameState[roomId].userSeats[userIndex].stake = user.balance
          }
        })
      }
    }

  }

  if (roomId && !gameState[roomId]) {
    Logger.log(Date.now(), 'PokerTableView - Initializing game state with roomId: ', roomId)
    initializeState(roomId)
  }

  return {
    state: gameState[roomId],
    updateGameState,
    setState,
    resetGameState,
    playerUserNotes,
    replaceZoomGameState
  }
}
