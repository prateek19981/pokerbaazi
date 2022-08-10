import cloneDeep from 'lodash/cloneDeep'
import { Logger } from '@services'

export interface PokerTableChatHistoryItemModel {
  seatId: number,
  avatarId: number,
  username: string,
  message: string,
}

export interface PokerTableHandHistoryPlayerDetails {
  username: string,
  winType: string,
  userPosition: string,
  userCards: string[],
  holeCards: string[],
  cardFlip: boolean,
  winningAmount: number,
}

export interface PokerTableHandHistoryUserAction {
  username: string,
  userAction: string,
  userPosition: string,
  amount: number,
  time: string
}

export interface PokerTableHandHistoryRoundDetails {
  preFlop: PokerTableHandHistoryUserAction[],
  flop: PokerTableHandHistoryUserAction[],
  turn: PokerTableHandHistoryUserAction[],
  river: PokerTableHandHistoryUserAction[]
}

export interface PokerTableHandHistoryItemModel {
  handId: number,
  numberOfPlayers: number,
  hasRit: boolean,
  numberOfHoleCards: number,
  communityCards: string[],
  communityCardsRIT: string[],
  playerDetails: PokerTableHandHistoryPlayerDetails[],
  roundDetails: PokerTableHandHistoryRoundDetails,
  totalPot: number
}

export interface PokerTableUserNoteModel {
  username: string,
  color: number,
  message: string,
}

export interface PokerTableUserSeatModel {
  seatId: number,
  userId: number,
  avatarId: number,
  username: string,
  stake: number, // balance
  level: string,
  state: string | null, // caption
  cards: string[],
}

export interface PokerTableUserRaiseOption {
  min: number,
  max: number,
}

export interface PokerTableUserTurnOptions {
  callAmount: number,
  fold: boolean,
  check: boolean,
  raise: PokerTableUserRaiseOption,
}

export interface PokerTableUserAdvanceTurnOptions {
  roundMaxBet: number,
  advanceBet: number,
}

export interface PokerTableSitOutModel {
  sitOutAll: boolean,
  sitOutTourney: boolean,
  sitOutNextHand: boolean,
  sitOutNextBB: boolean,
  sitOutCash: boolean,
}

export interface PokerTableWaitingListDetailsModel {
  showCheckbox: boolean,
  joined: boolean,
  userPosition: number,
  usersCount: number,
}

export interface PokerTableGameChipsDetailsModel {
  seatId: number,
  amount: number,
}

export interface PokerTableProfitLossModel {
  username: string,
  userId: number,
  profit: number,
  buyIn: number
}

export interface PokerTableStatsModel {
  numberOfPlayedHands: number,
  wonHands: number,
  profit: number,
  showDown: number,
  noShowDown: number,
  flopSeen: number,
  flopSeenOnSB: number,
  flopSeenOnBB: number,
  flopSeenOther: number,
  totalBuyin: number,
}

export interface PokerTablePlayerDetails {
  rank: number,
  walletAmount: number,
  userName: string,
  bountyAmount: number,
  status: number,
}

export interface PokerTableDetails {
  playerCount: number,
  status: number,
  maxStake: number,
  minStake: number,
  tourneyId: number,
  tableId: number,
  tableName: string,
}

export interface PokerTablePrizeDetails {
  label: string,
  visible: boolean,
  value: string,
}

export interface PokerTableStakeDetails {
  level: number,
  levelPeriod: number,
  smallBlind: number,
  bigBlind: number,
  ante: number,
}

export interface PokerTableWinnerDetails {
  rank: number,
  playerName: string,
  winAmount: number,
}

export interface PokerTableTourneyDetails {
  prizeAmount: number,
  reEntries: number,
  status: number,
  averageStake: number,
  smallestStake: number,
  largestStake: number,
  lateRegEndTime: number,
  lateRegAvailable: boolean,
  nextLevelIn: number,
  nextLevel: number,
  tourneyStatus: number,
  tourneyName: string,
  currentLevel: string,
  paidPlayers: number,
  entrants: number,
  isBounty: boolean,
  rank: string,
  playersEliminated: number,
  bountyCollected: number,
}

export interface PokerTableTourneyStakeModel {
  level: number,
  levelPeriod: number,
  smallBlind: number,
  bigBlind: number,
  ante: number,
}

export interface PokerTableMiniTourneyModel {
  tourneyDetails: PokerTableTourneyDetails,
  prizeList: PokerTablePrizeDetails[],
  stakeDetails: PokerTableStakeDetails[],
  playerEntriesList: PokerTablePlayerDetails[] | null,
  tableList: PokerTableDetails[] | null,
  winnerList: PokerTableWinnerDetails[] | null,
}

export interface PokerTableMessagesModel {
  id: number,
  message: string,
  headerLabel: string,
  time: number | null, // In secs
  hideMessage: boolean,
  isAddOn: boolean | null
}

export interface PokerTableTourneyWinnerModel {
  rank: number,
  amount: number,
  isBounty: boolean,
}

export interface PokerTableTourneyBreakModel {
  isAddOn: boolean,
  message: string,
  time: number | null // In secs
}

export interface PokerTableReBuyDetails {
  balance: number,
  reBuyAmount: number,
  doubleReBuyAmount: number | null,
  reBuyChips: number | null,
  isDoubleRebuy: boolean,
  isAuto: boolean,
  isReBuyAllowed: boolean,
  time: number,
  message: string
}

export interface PokerTableAddOnDetails {
  balance: number,
  addOnAmount: number,
  isAddOnAllowed: boolean,
  message: string,
  addOnChips: number,
}

export interface PokerTableBountyDetails {
  earnedBountyAmount: number,
  eliminatedUsersCount: number,
  isBounty: boolean,
}

export interface PokerTableState {
  isTableActive: boolean,
  gameId: number,
  userInGame: boolean,
  userSeated: boolean,
  userSeats: PokerTableUserSeatModel[],
  userSeatId: number | null,
  gameSmallBlind: number | null,
  gameBigBlind: number | null,
  gameName: string | null,
  anteAmount: number | null,
  userStake: number | null,
  isSitOut: boolean,
  isFolded: boolean,
  flopState: string | null,
  currentBetAmount: number,
  userNotes: PokerTableUserNoteModel[],
  gameTotalPotAmount: number | null,
  gameNumberOfSeats: number,
  isTourney: boolean,
  isAutoSitout: boolean,
  gameNumberOfCards: number | null,
  gameAntiBankingTime: number | null,
  openCards: string[],
  turnSeatId: number | null, // Check if we really need this state
  sitOutNextHand: null,
  gameReBuyAllowed: boolean,
  gameAutoReBuyAllowed: boolean,
  gameAutoDoubleReBuyAllowed: boolean,
  gameAutoAddOnAllowed: boolean,
  gameOptionAutoDoubleReBuyChecked: boolean,
  gameOptionAutoReBuyChecked: boolean,
  gameOptionAutoAddOnChecked: boolean,
  gameOptionStraddleChecked: boolean,
  gameOptionRitChecked: boolean,
  gameRitAllowed: boolean,
  gameStraddleAllowed: boolean,
  gameAnonymous: boolean,
  gameTitle: string | null,
  reserveSeatTimer: number | null,
  reservedSeatId: number | null,
  reserveSeatMessage: null,
  isTopUpAllowed: boolean,
  topUpAvailabilityMessage: null,
  topUpMessageStatus: null,
  tourneyId: number | null,
  gameType: number | null,
  gameMinBuyIn: number | null,
  gameMaxBuyIn: number | null,
  gameTourneyStakeDetails: PokerTableStakeDetails[],
  isProgressiveBounty: boolean,
  isPrivateTable: boolean,
  chatMessages: PokerTableChatHistoryItemModel[],
  isFinalGame: boolean,
  isBuyInOpen: boolean,
  isPracticeGame: boolean,
  gameHandId: number | null,
  lastGameResetHandId: number | null,
  tableThemeId: number
  finalTableThemeId: number
  isDealMaking: boolean
  isSng: boolean
  isFreeRollTourney: boolean
  isChatBlocked: boolean,
  isZoomGame: boolean,
  isJoinSimilarTableAllowed: boolean,
  maxTablesPerUser: number
}

const state: PokerTableState = {
  isTableActive: false,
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

    gameState[previousRoomId] = undefined
    delete gameState[previousRoomId]
  }
}

export function useGameState (roomId?: RoomID) {

  function updateGameState(roomId: RoomID, event: string, params: any) {

    setState(roomId, params)

    Logger.log(`Data events - ${event}`, JSON.stringify(params))

    if (event === 'table-bet-chips') {
      if (params.betChipsInfo) {
        const user = params.betChipsInfo.find(user => user.seatId === gameState[roomId].userSeatId)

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
