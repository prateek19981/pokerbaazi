import _ from 'lodash'
import { PokerTableState } from './poker-table-main-state.props'

const state: PokerTableState = {

  gameId: 2,

  gameTitle: null,

  userInGame: false,

  userSeated: false,

  userSeats: [],

  userSeatId: null,

  gameSmallBlind: null,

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

  gameLevel: null, // FIXME: Removed from initResponse in QA

  isAddOnAvailable: null, // FIXME: Removed from TournamentInfoResponse in QA

  gameAntiBankingTime: null,

  openCards: [],

  // Check if we really need this state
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

  // chatMessages: [], // FIXME: Maybe need to make it reactive

  gameTourneyStakeDetails: [],

}

const gameState: PokerTableState[] = []

function setState (tableIndex: number, params: any) {

  if (params) {
    Object.keys(params).forEach(key => {

      if (key in gameState[tableIndex]) {
        gameState[tableIndex][key] = params[key]
      } else {
        // console.warn('Field not in the game state', key)
      }

    })
  }
}

function initializeState (tableIndex: number) {
  gameState[tableIndex] = _.cloneDeep(state)
}

function resetGameState (tableIndex: number) {
  gameState.splice(tableIndex, 1)
}

export function useGameState (tableIndex?: number) {

  function updateGameState(tableIndex: number, event: string, params: any) {
    // console.log('Event: ', event, JSON.stringify(params))

    setState(tableIndex, params)

    if (event === 'table-bet-chips') {
      if (params.betChipsInfo) {
        const user = params.betChipsInfo.find(
          user =>
            user.seatId === gameState[tableIndex].userSeatId
        )

        if (user) { gameState[tableIndex].currentBetAmount = user.amount }

        params.betChipsInfo.forEach(user => {
          const userIndex = gameState[tableIndex].userSeats.findIndex(userInfo => userInfo.seatId === user.seatId)
          if (userIndex >= 0) {
            gameState[tableIndex].userSeats[userIndex].stake = user.balance
          }
        })

      }
    }

    else if (event === 'table-join-seat') {
      gameState[tableIndex].userSeats.push(params.joinSeat)
    }

    else if (event === 'table-free-seat') {
      const userPosition = gameState[tableIndex].userSeats.findIndex(user => user.seatId === params.seatId)
      userPosition >= 0 && gameState[tableIndex].userSeats.splice(userPosition, 1)
    }

    else if (event === 'table-reset') {
      const userSeatIndex = gameState[tableIndex].userInGame ? gameState[tableIndex].userSeats.findIndex(
        user =>
          user.seatId === gameState[tableIndex].userSeatId
      ) : -1

      if (userSeatIndex >= 0) {
        gameState[tableIndex].userSeats[userSeatIndex].cards = []
      }
    }

    else if (event === 'table-user-update-player-notes') {
      gameState[tableIndex].userNotes = [...params.userNotes]
    }

    // else if (event === 'table-winner') {
    //   if (gameState[index].userSeated && gameState[index].showPostBlindCheckbox && !gameState[index].isTourney) {
    //     table.postBlind(gameState[index].gamePostBlind)
    // self.c.setWaitForBigBlindState(self.gamePostBlind, self.userSeatId)
    // yield self.c.setWaitForBigBlindTurn(self.gamePostBlind)
    //   }
    // }

  }

  if (!gameState[tableIndex]) {
    initializeState(tableIndex)
  }

  return {
    state: gameState[tableIndex],
    updateGameState,
    setState,
    resetGameState
  }
}
