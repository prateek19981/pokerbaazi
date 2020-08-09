import { flow, getParent, types } from 'mobx-state-tree'
import { WinnerDetails } from './winner-details'
import { Seat } from './seat'
import { CardType } from './card-type'
import * as tableEvents from '../../utils/animation-events'
import * as SFSMethods from '../../services/connector-new/methods/sfs-connector-methods'
import { RootStore } from '..'
import { Card } from './card'
import { SitOutDetails } from './sit-out-details'
import { UserProfit } from './user-profit'
import { RoomConfig } from './room-config'
import { UserAction } from './user-action'
import { ThemeEngineDetails } from './theme-engine'
import {
  eventsWithAnimation,
  getDealerCards,
  getNumberOfCards,
  getWinnerSeatIndices,
} from './utils'

/**
 * All the states required for the game table.
 */
export const GameTable = types
  .model('GameTableModel', {
    /**
     * Unique identifier for a model.
     */
    identifier: types.maybeNull(types.number),

    /**
     * Table id.
     */
    roomId: types.maybeNull(types.number),

    /**
     * Tournament id.
     */
    tournamentId: types.maybeNull(types.number),

    /**
     * Server id.
     */
    serverId: types.maybeNull(types.number),

    /**
     * Server id.
     */
    lobbyId: types.maybeNull(types.number),

    /**
     * Seat id of user.
     */ seatId: types.maybeNull(types.number),

    /**
     * A param which on true, will pick any seatId on table.
     */
    reserveAnySeat: types.maybeNull(types.boolean),

    /**
     * A flag to whether reserve seat or not.
     */
    reserve: types.maybeNull(types.boolean),

    /**
     * A flag to check whether seat is reserved or not.
     */
    isReserved: types.maybeNull(types.boolean),

    /**
     * Any message after sending reserve seat request.
     */
    reserveSeatActionMessage: types.maybeNull(types.string),

    /**
     * Balance of the user.
     */
    balance: types.maybeNull(types.number),

    /**
     * Timer to reserve seat.
     */
    reserveTimer: types.maybeNull(types.number),

    /**
     * Minimum buy in of a table.
     */
    minBuyIn: types.maybeNull(types.number),

    /**
     * Maximum buy in of a table.
     */
    maxBuyIn: types.maybeNull(types.number),

    /**
     * The amount user is having when he sits on game table.
     */
    buyInAmount: types.maybeNull(types.number),

    /**
     * Flag whether user is on the table or not.
     */
    isSeated: types.maybeNull(types.boolean),

    /**
     * Whether RIT checkbox is checked or not.
     */
    ritCheckBox: types.maybeNull(types.boolean),

    /**
     * Flag whether RIT checkbox is checked or not.
     */
    isSeatLeft: types.maybeNull(types.boolean),

    /**
     * Message in response.
     */
    caption: types.maybeNull(types.string),

    /**
     * Last user turn action.
     */
    lastUserTurnAction: types.maybeNull(types.string),

    isOverride: types.maybeNull(types.boolean),

    /**
     * Whether user wants to top up its account or not.
     */
    topUpLoad: types.maybeNull(types.boolean),

    /**
     * Amount which user want to add to its balance.
     */
    topUpAmount: types.maybeNull(types.number),

    /**
     * Chips user has added.
     */
    addedChip: types.maybeNull(types.number),

    /**
     * Amount which is user have on current table.
     */
    currentTableAmount: types.maybeNull(types.number),

    /**
     * Username of the user.
     */
    userName: types.maybeNull(types.string),

    /**
     * Whether to show chat bubble when players chat with each other.
     */
    chatBubble: types.maybeNull(types.boolean),

    /**
     * Id of avatar of some particular user.
     */
    avatarNumber: types.maybeNull(types.number),

    /**
     * Id of smiley to show.
     */
    smileyId: types.maybeNull(types.number),

    /**
     * Seat id of user on whose avatar smiley will be displayed.
     */
    smileySeatId: types.maybeNull(types.number),

    /**
     * Cards of user.
     */
    playedHands: types.maybeNull(types.number),

    /**
     * Cards of winner.
     */
    wonHands: types.maybeNull(types.number),

    /**
     * whether to show down or not.
     */
    showDown: types.maybeNull(types.number),

    /**
     * Whether to show down or not.
     */
    noShowDown: types.maybeNull(types.number),

    /**
     * Whether to se flop or not.
     */
    flopSeen: types.maybeNull(types.number),

    /**
     * Whether to se flop or not on small blind.
     */
    flopSeenOnSB: types.maybeNull(types.number),

    /**
     * Whether to se flop or not on big blind.
     */
    flopSeenOnBB: types.maybeNull(types.number),

    /**
     * Whether to se flop or not on other than big or small blind.
     */
    flopSeenOther: types.maybeNull(types.number),

    /**
     * Total buy in amount of user.
     */
    totalBuyIn: types.maybeNull(types.number),

    /**
     * Whether user wants to si tout or not.
     */
    doSitOut: types.maybeNull(types.boolean),

    /**
     * Id to identify type of sit out.
     */
    sitOutType: types.maybeNull(types.number),

    /**
     * Whether user wants to join waiting list or not.
     */
    joinWaitingList: types.maybeNull(types.boolean),

    /**
     * Position where user is seating.
     */
    userPosition: types.maybeNull(types.number),

    /**
     * Whether some particular user joined the waiting list or not.
     */
    userJoinedWaitingList: types.boolean,

    /**
     * Whether to show join waiting list button or not.
     */
    showJoinWaitListButton: types.boolean,

    /**
     * Length of waiting list.
     */
    waitListSize: types.maybeNull(types.number),

    /**
     * Whether to post big blind automatically or not.
     */
    isAutoPostBB: types.maybeNull(types.boolean),

    /**
     * Whether to post big blind automatically or not.
     */
    autoPostBB: types.maybeNull(types.boolean),

    /**
     * Whether to show auto post BB button or not.
     */
    showAutoPostBB: types.maybeNull(types.boolean),

    /**
     * User action.
     */
    userAction: types.maybeNull(types.number),

    /**
     * User bet amount.
     */
    betAmount: types.maybeNull(types.number),

    /**
     * User chips.
     */
    userChips: types.maybeNull(types.number),

    /**
     * Total pot amount.
     */
    totalPotAmount: types.optional(types.maybeNull(types.number), 0),

    /**
     * Id of advance user action.
     */
    advanceActionId: types.maybeNull(types.number),

    /**
     * Current user turn id.
     */
    whoseTurn: types.string,

    /**
     * Timer counter.
     */
    turnTime: types.number,

    /**
     * Timer name.
     */
    timerName: types.string,

    /**
     * Id of user action.
     */
    actionType: types.number,

    /**
     * Whether the response is successful or not.
     */
    isSuccess: types.boolean,

    /**
     * List of cards to shown.
     */
    showCardsList: types.array(types.number),

    /**
     * List of split pot amount.
     */
    potAmountList: types.maybeNull(types.array(types.number)),

    /**
     * List of RIT split pot amount.
     */
    potAmountListRit: types.maybeNull(types.array(types.number)),

    /**
     * Details of all sit out options for user.
     */
    sitOutMap: types.map(SitOutDetails),

    /**
     * Details of user cards.
     */
    userCardListMap: types.optional(types.array(Card), []),

    /**
     * Details of user profit.
     */
    userProfitList: types.optional(types.array(UserProfit), []),

    /**
     * Flag to load things afterwards.
     */
    wait: types.maybeNull(types.boolean),

    /**
     * Current time stamp.
     */
    time: types.maybeNull(types.number),

    /**
     * Whether the table is RIT or not.
     */
    rit: types.maybeNull(types.boolean),

    /**
     * Winner details.
     */
    WinnerDataList: types.optional(types.array(WinnerDetails), []),

    /**
     * Seat id of dealer.
     */
    dealerSeatId: types.maybeNull(types.number),

    /**
     * Seat id of small blind.
     */
    smallBlindSeatId: types.maybeNull(types.number),

    /**
     * Seat id of big blind.
     */
    bigBlindSeatId: types.maybeNull(types.number),

    /**
     * Seat id of straddle.
     */
    straddleSeatId: types.maybeNull(types.number),

    /**
     * Table id.
     */
    tableId: types.maybeNull(types.number),

    /**
     * Whether the open table has any games left on it or not.
     */
    isActive: types.maybeNull(types.boolean),

    /**
     * Game type.
     */
    gameId: types.maybeNull(types.number),

    /**
     * Seat id of user whose turn is there.
     */
    whoseTurnSeatId: types.maybeNull(types.number),

    /**
     * Cards to display on table.
     */
    dealerCards: types.maybeNull(types.optional(CardType, {})),

    /**
     * Cards to display on RIT table.
     */
    dealerCardsRit: types.maybeNull(types.optional(CardType, {})),

    /**
     * User cards.
     */
    holeCardDataList: types.array(Card),

    /**
     * All the information of all players seating on table.
     */
    seatInfoDataList: types.optional(types.array(Seat), []),

    /**
     * List of cards on table.
     */
    dealerCardsList: types.maybeNull(types.optional(CardType, {})),

    /**
     * List of RIT cards on table.
     */
    dealerCardsRitList: types.maybeNull(types.optional(CardType, {})),

    /**
     * Chat message.
     */
    chatMessage: types.maybeNull(types.string),

    /**
     * Player notes.
     */
    notes: types.maybeNull(types.string),

    /**
     * The options to display to user when his turns come.
     */
    userTurnOptions: types.maybeNull(types.optional(types.frozen(), {})),

    /**
     * Whether the table is straddle type or not.
     */
    straddle: types.maybeNull(types.boolean),

    /**
     * Game type.
     */
    gameType: types.maybeNull(types.number),

    /**
     * Whether game table is loaded or not.
     */
    gameTableIsLoaded: types.boolean,

    /**
     * List of tables.
     */
    room: types.maybeNull(types.map(types.frozen({}))),

    /**
     * The action some particular user performs during his turn.
     */
    currentUserActionInfo: types.maybeNull(UserAction),

    /**
     * Theme config of table.
     */
    themeEngine: types.optional(ThemeEngineDetails, {}),

    /**
     * Details of table.
     */
    roomSpecs: types.optional(RoomConfig, {}),

    /**
     * Time after which game will start.
     */
    timeToStartGameInSec: types.number,

    /**
     * Previous user turn.
     */
    prvWhoseTurn: types.maybeNull(types.string),

    /**
     * Previous user timer name.
     */
    prvTimerName: types.maybeNull(types.string),

    /**
     * Previous user time.
     */
    prvTurnTime: types.maybeNull(types.number),

    /**
     * Previous user time counter.
     */
    timeCounter: types.maybeNull(types.number),

    /**
     * Whether selected table is already open or not.
     */
    alreadyOpen: types.boolean,

    /**
     * Name of the tournament.
     */
    tournamentName: types.string,
  })
  .actions(self => ({
    // setRoomDetails(roomId, tournamentId, serverId, lobbyId, tournamentName) {
    //   self.roomId = roomId
    //   self.serverId = serverId
    //   self.tournamentId = tournamentId
    //   self.tournamentName = tournamentName
    //   console.log('self.roomId', self.roomId, self.serverId, self.tournamentId, self.gameType)
    // },
  }))
  .views(self => ({
    get lobbyConnector() {
      return getParent<RootStore>(self, 2).lobbyConnector
    },
  }))
  .views(self => ({
    get tableConnector() {
      return self.lobbyConnector.getTableConnector(
        self.roomId,
        self.tournamentId,
        self.serverId,
        self.lobbyId,
      )
    },
  }))
  .actions(self => ({
    resetBadge() {
      self.currentUserActionInfo.lastUserTurnAction = null
    },
    emitDataToAnimationApi({ uiEvent, dataHandler, updateModel }: any, data: any) {
      const tableConnector = self.tableConnector
      console.log(uiEvent)
      switch (uiEvent) {
        case SFSMethods.GAME_READY:
          tableConnector.emit(tableEvents.DEAL_CARDS, {
            seatIndices: data,
            numberOfCards: getNumberOfCards(self.gameType),
          })
          break
        case SFSMethods.USER_TURN:
          if (
            self.prvTimerName === data.timerName &&
            self.timeCounter > data.timeCounter &&
            self.prvWhoseTurn === data.whoseTurn
          ) {
            break
          }
          tableConnector.emit(tableEvents.SHOW_SPINNER, {
            seatId: data.whoseTurn,
            timerName: data.timerName,
            time: data.timeCounter,
          })
          self.prvTimerName = data.timerName
          self.timeCounter = data.timeCounter
          self.prvWhoseTurn = data.whoseTurn
          break
        case SFSMethods.DEALER_CARDS:
          tableConnector.emit(tableEvents.REVEAL_CARDS, getDealerCards(data))
          tableConnector.emit(tableEvents.POT_SPLIT_ANIMATION, {
            potList: self.potAmountList,
            potListRit: self.potAmountListRit,
          })
          break
        case SFSMethods.WINNER_INFO:
          tableConnector.emit(tableEvents.SHOW_WINNING, {
            winnerInfo: getWinnerSeatIndices(data, self.seatInfoDataList),
          })
          tableConnector.emit(tableEvents.COLLECT_CHIPS)
          break
        case SFSMethods.SEAT: {
          const action = data.currentUserActionInfo.lastUserTurnAction
          if (action === tableEvents.CALL || action === tableEvents.RAISE || action === 'Allin') {
            tableConnector.emit(tableEvents.BET_CHIPS, {
              amount: data.currentUserActionInfo.betAmount,
              seatId: data.currentUserActionInfo.seatId,
            })
          }
          break
        }
        default:
          data = dataHandler ? dataHandler(data) : data
          tableConnector.emit(uiEvent, data)
          if (updateModel && data) {
            Object.keys(data).forEach(key => (self[key] = data[key]))
          }
      }
    },
    resetPotList() {
      self.potAmountListRit = null
      self.potAmountList = null
    },
  }))
  .actions(self => ({
    populateFieldsFromResponse(identifier: string, data: any) {
      if (!data) return
      eventsWithAnimation[identifier] &&
        self.emitDataToAnimationApi(eventsWithAnimation[identifier], data)
      try {
        for (const [key, value] of Object.entries(data)) {
          if (key === 'totalPotAmount' && value === null) continue
          self[key] = value
        }
      } catch (err) {
        console.error('Error while populating fields in game table model', err)
      }
    },
    populateSeatInfo(data: any) {
      if (!data) return
      try {
        self.seatInfoDataList.push(data)
      } catch (err) {
        console.error('Error while populating fields in seatInfoDataList', err)
      }
    },
    setUserStatedBadge(data: any, identifier: any) {
      // console.log('setUserStatedBadge', data, identifier)
      self.seatInfoDataList.map(ele => {
        if (ele.seatId === data.seatId) {
          if (identifier === 'connectionState') {
            data.status === 2 && (ele.caption = tableEvents.DISCONNECTED)
            data.status === 0 && (ele.caption = 'connected')
          } else if (identifier === tableEvents.SIT_OUT) {
            ele.caption = tableEvents.SIT_OUT
          } else {
            ele.caption = ''
          }
        }
      })
    },
    userLeaveSeat(data: any) {
      for (let i = 0; i < self.seatInfoDataList.length; i++) {
        if (self.seatInfoDataList[i].seatId === data.seatId) {
          self.seatInfoDataList.splice(i, 1)
          break
        }
      }
    },
    updateUserChips(data: any) {
      for (let i = 0; i < self.seatInfoDataList.length; i++) {
        if (self.seatInfoDataList[i].seatId === data.currentUserActionInfo.seatId) {
          self.seatInfoDataList[i].betAmount = data.currentUserActionInfo.userChips
          break
        }
      }
    },
    updateUserBalance(data: any) {
      for (let j = 0; j < data.length; j++) {
        for (let i = 0; i < self.seatInfoDataList.length; i++) {
          if (self.seatInfoDataList[i].seatId === data[j].seatId) {
            self.seatInfoDataList[i].betAmount = data[j].amount
          }
        }
      }
    },
    resetPotAmounts() {
      self.totalPotAmount = 0
      self.potAmountList = null
    },
  }))
  .actions(self => {
    const tableConnector = self.tableConnector

    const responseHandler = flow(function*() {
      tableConnector.on('userStateChangeResponse', data => {
        self.setUserStatedBadge(data, 'connectionState')
      })
      tableConnector.on('backAction', data => self.setUserStatedBadge(data, ''))

      tableConnector.on(SFSMethods.SITOUT, data =>
        self.setUserStatedBadge(data, tableEvents.SIT_OUT),
      )

      tableConnector.on('winnerBalance', data => self.updateUserBalance(data))
      tableConnector.on('resetUserBadge', () => self.resetBadge())

      SFSMethods.events.map((event: string) => {
        tableConnector.on(event, data => {
          try {
            self.populateFieldsFromResponse(event, data)
          } catch (e) {
            console.info('Error: ', e, ' at responseHandler in game table model for event', event)
          }
        })
      })
      tableConnector.on('UserJoinActionResponse', data => {
        self.populateSeatInfo(data)
      })
      tableConnector.on(SFSMethods.SEAT, data => {
        const caption = data.currentUserActionInfo.lastUserTurnAction
        if (caption === 'Call' || caption === 'Raise' || caption === 'Allin') {
          self.updateUserChips(data)
        }
      })

      Object.keys(eventsWithAnimation).forEach(eventKey => {
        tableConnector.on(eventKey, data =>
          self.emitDataToAnimationApi(eventsWithAnimation[eventKey], data),
        )
      })
    })

    const init = flow(function*() {
      try {
        tableConnector.init(
          self.roomId,
          self.tournamentId,
          self.serverId,
          self.gameType,
          self.lobbyId,
        )
      } catch (err) {
        console.error('Could not init(): ', err)
      }
    })

    const loginRequest = flow(function*(username: string, password: string) {
      try {
        const res = yield tableConnector.loginRequest(username, password)
      } catch (err) {
        console.error('Could not login(): ', err)
      }
    })

    const joinWaitingList = flow(function*(room: object, session: string, add: boolean) {
      try {
        tableConnector.joinWaitingList(self.roomId, add, self.gameType)
      } catch (err) {
        console.error('Error at waitingList() in game-table-model ', err)
      }
    })

    const reserveSeat = flow(function*(seatId: number, reserve: boolean) {
      try {
        tableConnector.reserveSeat(self.roomId, seatId, self.gameType, reserve)
      } catch (err) {
        console.error('Could not reserveSeat(): ', err)
      }
    })

    const joinGame = flow(function*(seatId: number, buyInAmount: number, autoBuyIn: boolean) {
      try {
        tableConnector.joinGame(self.roomId, seatId, buyInAmount, autoBuyIn, self.gameType)
      } catch (err) {
        console.error('Could not takeSeat(): ', err)
      }
    })

    const userStatistics = flow(function*() {
      try {
        tableConnector.userStatistics(self.roomId, self.gameType)
      } catch (err) {
        console.error('Error at userStatistics() in game-table-model ', err)
      }
    })

    const getProfitLossDetails = flow(function*() {
      try {
        tableConnector.getProfitLossDetails(self.roomId, self.gameType)
      } catch (err) {
        console.error('Error at usersProfitLoss() in game-table-model ', err)
      }
    })

    const setUserAdvanceAction = flow(function*(checkKey: number, betAmount: number) {
      try {
        tableConnector.setUserAdvanceAction(self.roomId, checkKey, betAmount, self.gameType)
      } catch (err) {
        console.error('Error at advancePlayerAction() in game-table-model ', err)
      }
    })

    const sendChatMessage = flow(function*(message: string) {
      try {
        tableConnector.sendChatMessage(self.roomId, message, self.gameType)
      } catch (err) {
        console.error('Error at chatting() in game-table-model ', err)
      }
    })

    const sendSmiley = flow(function*(smileyId: number) {
      try {
        tableConnector.sendSmiley(self.roomId, smileyId, self.gameType)
      } catch (err) {
        console.error('Error at smiley() in game-table-model ', err)
      }
    })

    const getUserTopUpAvailability = flow(function*(seatId: number, isOverride: boolean) {
      try {
        tableConnector.getUserTopUpAvailability(self.roomId, seatId, isOverride, self.gameType)
      } catch (err) {
        console.error('Error at topUpLoad() in game-table-model ', err)
      }
    })

    const topUpUserChips = flow(function*(topUpAmount: number) {
      try {
        tableConnector.topUpUserChips(self.roomId, topUpAmount, self.gameType)
      } catch (err) {
        console.error('Error at topUp() in game-table-model ', err)
      }
    })

    const setRunItTwice = flow(function* setRunItTwice(runItTwice: boolean) {
      try {
        tableConnector.setRunItTwice(self.roomId, runItTwice, self.gameType)
      } catch (err) {
        console.error('Error at rit() in game-table-model ', err)
      }
    })

    const setWaitForBigBlindState = flow(function*(
      isAutoPost: boolean,
      status: string,
      seatId: number,
    ) {
      try {
        tableConnector.autoPostBBRStateRequest(
          self.roomId,
          self.tournamentId,
          self.serverId,
          status,
          seatId,
          isAutoPost,
          self.gameType,
        )
      } catch (err) {
        console.error('Error at autoPostBb() in game-table-model ', err)
      }
    })

    const userSitOut = flow(function*(doSitOut: boolean, sitOutType: number) {
      try {
        tableConnector.userSitOut(self.roomId, doSitOut, sitOutType, self.gameType)
      } catch (err) {
        console.error('Error at sitOut() in game-table-model ', err)
      }
    })

    const updatePlayerNotes = flow(function*(
      userName: string,
      message: string,
      type: string,
      room: object,
      session: string,
      color: string,
      clickAction: string,
    ) {
      try {
        tableConnector.updatePlayerNotes(
          userName,
          self.roomId,
          message,
          color,
          type,
          self.gameType,
          clickAction,
        )
      } catch (err) {
        console.error('Error at playerNotes() in game-table-model ', err)
      }
    })

    const setUserShowCard = flow(function*(showCardNo1: number, showCardNo2: number) {
      try {
        tableConnector.showCardsRequest(self.roomId, showCardNo1, showCardNo2, self.gameType)
      } catch (err) {
        console.error('Error at showCards() in game-table-model ', err)
      }
    })

    const setStraddle = flow(function*(straddle: boolean) {
      try {
        tableConnector.straddleRequest(self.roomId, straddle, self.gameType)
      } catch (err) {
        console.error('Error at straddle() in game-table-model ', err)
      }
    })

    const leaveSeat = flow(function*(seatId: number, isButtonTriggered: boolean) {
      try {
        tableConnector.leaveSeat(self.roomId, seatId, isButtonTriggered, self.gameType)
      } catch (err) {
        console.error('Error at leaveSeat() in game-table-model ', err)
      }
    })

    const quitTable = flow(function*() {
      try {
        tableConnector.quitTable(self.roomId, self.gameType)
      } catch (err) {
        console.error('Error at quitTable() in game-table-model ', err)
      }
    })

    const gameCallAction = flow(function*() {
      try {
        tableConnector.gameCallAction(self.roomId, self.gameType)
      } catch (err) {
        console.error('Error at gameCallAction() in game-table-model ', err)
      }
    })

    const gameCheckAction = flow(function*() {
      try {
        tableConnector.gameCheckAction(self.roomId, self.gameType)
      } catch (err) {
        console.error('Error at gameCheckAction() in game-table-model ', err)
      }
    })

    const gameRaiseAction = flow(function*(betAmount: number) {
      try {
        tableConnector.gameRaiseAction(self.roomId, betAmount, self.gameType)
      } catch (err) {
        console.error('Error at gameRaiseAction() in game-table-model ', err)
      }
    })

    const gameFoldAction = flow(function*(betAmount: number) {
      try {
        tableConnector.gameFoldAction(self.roomId, self.gameType)
      } catch (err) {
        console.error('Error at gameFoldAction() in game-table-model ', err)
      }
    })

    const addOnUserChips = flow(function*() {
      try {
        tableConnector.addOnUserChips(self.roomId, self.gameType)
      } catch (err) {
        console.error('Error at gameFoldAction() in game-table-model ', err)
      }
    })

    const reBuyAvailability = flow(function*(seatId) {
      try {
        tableConnector.reBuyAvailability(self.roomId, self.gameType, seatId)
      } catch (err) {
        console.error('Error at gameFoldAction() in game-table-model ', err)
      }
    })
    const setAutoAddOn = flow(function*(seatId) {
      try {
        tableConnector.setAutoAddOn(self.roomId, seatId, self.gameType)
      } catch (err) {
        console.error('Error at gameFoldAction() in game-table-model ', err)
      }
    })

    const autoReBuyUserChips = flow(function*(finalReBuy, doubleReBuy, leaveTourney) {
      try {
        tableConnector.autoReBuyUserChips(
          self.roomId,
          self.gameType,
          finalReBuy,
          doubleReBuy,
          leaveTourney,
        )
      } catch (err) {
        console.error('Error at gameFoldAction() in game-table-model ', err)
      }
    })

    const burstPopUp = flow(function*() {
      try {
        tableConnector.burstPopUp(self.roomId, self.gameType)
      } catch (err) {
        console.error('Error at gameFoldAction() in game-table-model ', err)
      }
    })

    const getGameHandHistory = flow(function*() {
      try {
        tableConnector.getGameHandHistory(self.roomId, self.gameType)
      } catch (err) {
        console.error('Error at gameFoldAction() in game-table-model ', err)
      }
    })

    const getUserAddOnAvailability = flow(function*(seatId) {
      try {
        tableConnector.getUserAddOnAvailability(self.roomId, seatId, self.gameType)
      } catch (err) {
        console.error('Error at gameFoldAction() in game-table-model ', err)
      }
    })

    const reBuyChips = flow(function*() {
      try {
        tableConnector.reBuyChips(self.roomId, self.gameType)
      } catch (err) {
        console.error('Error at gameFoldAction() in game-table-model ', err)
      }
    })

    const setAutoReBuy = flow(function*(seatId) {
      try {
        tableConnector.setAutoReBuy(self.roomId, seatId, self.gameType)
      } catch (err) {
        console.error('Error at gameFoldAction() in game-table-model ', err)
      }
    })

    const setWaitForBigBlindTurn = flow(function*(seatId) {
      try {
        tableConnector.setWaitForBigBlindTurn(self.roomId, seatId, self.gameType)
      } catch (err) {
        console.error('Error at gameFoldAction() in game-table-model ', err)
      }
    })

    const getSimilarTable = flow(function*() {
      try {
        const res = yield self.lobbyConnector.getSimilarTable(
          self.roomId,
          self.gameType,
          self.lobbyId,
        )
        getParent<RootStore>(self, 2).createGameTableConnection()
        return res
      } catch (err) {
        console.error('Error at similarTableRequest() in game-table-model ', err)
      }
    })

    const disconnectGameSocket = flow(function*() {
      try {
        self.lobbyConnector.removeTableConnector(tableConnector)
        self.alreadyOpen = false
      } catch (err) {
        console.error('Error at disconnectGameSocket() in game-table-model ', err)
      }
    })

    return {
      responseHandler,
      init,
      loginRequest,
      joinWaitingList,
      reserveSeat,
      joinGame,
      userStatistics,
      getProfitLossDetails,
      setUserAdvanceAction,
      sendChatMessage,
      sendSmiley,
      getUserTopUpAvailability,
      topUpUserChips,
      setRunItTwice,
      setWaitForBigBlindState,
      userSitOut,
      updatePlayerNotes,
      setUserShowCard,
      setStraddle,
      leaveSeat,
      quitTable,
      gameCallAction,
      gameCheckAction,
      gameRaiseAction,
      gameFoldAction,
      addOnUserChips,
      reBuyAvailability,
      setAutoAddOn,
      autoReBuyUserChips,
      burstPopUp,
      getGameHandHistory,
      getUserAddOnAvailability,
      reBuyChips,
      setAutoReBuy,
      setWaitForBigBlindTurn,
      getSimilarTable,
      disconnectGameSocket,
    }
  })
