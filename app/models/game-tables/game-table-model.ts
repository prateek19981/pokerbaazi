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
     * User id of user.
     */
    userId: types.number,

    /**
     * Whether selected table is already open or not.
     */
    alreadyOpen: types.boolean,

    /**
     * Name of the tournament.
     */
    tournamentName: types.string,
  })
  .views(self => ({
    get lobbyConnector() {
      return getParent<RootStore>(self, 2).lobbyConnector
    },
  }))
  .actions(self => ({
    getTableConnector() {
      return self.lobbyConnector.getTableConnector(
        self.roomId,
        self.tournamentId,
        self.serverId,
        // self.lobbyId,
      )
    },
  }))
  .actions(self => ({
    resetBadge() {
      for (let i = 0; i < self.seatInfoDataList.length; i++) {
        self.currentUserActionInfo.lastUserTurnAction = null
      }
    },
    emitDataToAnimationApi(data, identifier) {
      function getNumberOfCards(gameType: number) {
        if (gameType === 1) return 2
        else if (gameType === 2) return 4
        else return 5
      }

      function getWinnerSeatIndices(data) {
        const userInfoMap = new Map()
        self.seatInfoDataList.map(ele => {
          userInfoMap.set(ele.playerId, ele.seatId)
        })
        const res: any = []
        data.winnerDataList.map(ele => {
          ele.winnerDetails.winnerList.map(user => {
            if (userInfoMap.get(user.playerId)) {
              res.push({
                seatId: userInfoMap.get(user.playerId),
                amount: user.actualWinAmount,
                winnerHandInfo: ele.winnerDetails.winnersHandInfo,
                userCards: user.userBestHand.userCards && user.userBestHand.userCards,
                bestHandCards: user.userBestHand.bestHandCards && user.userBestHand.bestHandCards,
              })
            } else {
              console.info(
                'PlayerId is invalid ',
                user.playerId,
                ' check getWinnerSeatIndices in game-table-model',
                userInfoMap,
                user,
                data,
              )
            }
          })
        })
        return res
      }

      function getDealerCards(data) {
        const res: any = []
        function loopDealerCards(dealerCards) {
          for (const keys of Object.keys(dealerCards)) {
            if (dealerCards[keys]) {
              dealerCards[keys].map(ele => {
                res.push(ele)
              })
            }
          }
        }
        data.dealerCardsRit && loopDealerCards(data.dealerCardsRit)
        data.dealerCards && loopDealerCards(data.dealerCards)
        return res
      }
      const socket = self.getTableConnector().getSocket()
      switch (identifier) {
        case SFSMethods.GAME_READY:
          socket.emit(tableEvents.DEAL_CARDS, {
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
          socket.emit(tableEvents.SHOW_SPINNER, {
            seatId: data.whoseTurn,
            timerName: data.timerName,
            time: data.timeCounter,
          })
          self.prvTimerName = data.timerName
          self.timeCounter = data.timeCounter
          self.prvWhoseTurn = data.whoseTurn
          break
        case SFSMethods.DEALER_CARDS:
          socket.emit(tableEvents.REVEAL_CARDS, {
            cards: getDealerCards(data),
          })
          socket.emit(tableEvents.POT_SPLIT_ANIMATION, {
            potList: self.potAmountList,
            potListRit: self.potAmountListRit,
          })
          break
        case SFSMethods.WINNER_INFO:
          socket.emit(tableEvents.SHOW_WINNING, {
            winnerInfo: getWinnerSeatIndices(data),
          })
          socket.emit(tableEvents.COLLECT_CHIPS)
          break
        case SFSMethods.SEAT: {
          const action = data.currentUserActionInfo.lastUserTurnAction
          if (action === tableEvents.CALL || action === tableEvents.RAISE || action === 'Allin') {
            socket.emit(tableEvents.BET_CHIPS, {
              amount: data.currentUserActionInfo.betAmount,
              seatId: data.currentUserActionInfo.seatId,
            })
          }
          break
        }
        case 'SmileyResponse':
          break
        case 'resetGameTable':
          self.prvTimerName = ''
          self.timeCounter = -1
          self.prvWhoseTurn = ''
          socket.emit(tableEvents.RESET_GAME_TABLE_CONFIG)
          break
        case 'RoundStopResponse':
          socket.emit('resetGameTable')
          break
        case SFSMethods.ROOM_SPECS: {
          socket.emit(tableEvents.ROOM_CONFIG)
          self.alreadyOpen = true
          break
        }
        case 'staticCards':
          socket.emit(tableEvents.SHOW_STATIC_TABLE_CARDS, {
            cards: getDealerCards(data),
          })
          break
        case 'tableChips':
          socket.emit(tableEvents.SHOW_STATIC_CHIPS, data)
          break
        case 'showStaticBackCards':
          socket.emit(tableEvents.SHOW_BACK_CARDS, data)
          break
        case 'resetUserBadge':
          socket.emit(tableEvents.RESET_USER_ACTION_BADGE)
          break
        case 'removeBackCard':
          socket.emit(tableEvents.REMOVE_BACK_CARDS, { seatId: data.seatId })
          break
        case 'stopSpinner':
          socket.emit(tableEvents.STOP_SHOW_SPINNER)
          break
        case 'collectTableChips':
          socket.emit(tableEvents.COLLECT_CHIPS)
          break
        case 'initial':
          socket.emit(tableEvents.INITIAL_CAPTION, data)
          break
        case 'autoMuckCards':
          socket.emit('showCardsOnAvatar', data)
          break
      }
    },
    resetPotList() {
      self.potAmountListRit = null
      self.potAmountList = null
    },
  }))
  .actions(self => ({
    populateFieldsFromResponse(data: any, identifier: string) {
      // identifier === SFSMethods.WINNER_INFO && console.log(identifier, '1 ', data)
      // if (identifier === SFSMethods.GAME_READY) {
      //   self.emitDataToAnimationApi(data, identifier)
      // }
      if (identifier === SFSMethods.WINNER_INFO) {
        self.resetBadge()
      }
      if (!data) return
      self.emitDataToAnimationApi(data, identifier)
      try {
        for (const [key, value] of Object.entries(data)) {
          // console.log('Inside populateFieldsFromResponse method1 -> ', key, self[key])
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
    const tableConnector = self.getTableConnector()
    // const getTableEvents = () => {
    //   socket = emitterInstance
    //   return emitterInstance
    // }
    const socket = tableConnector.getSocket()

    const responseHandler = flow(function*() {
      tableConnector.on('userStateChangeResponse', data => {
        self.setUserStatedBadge(data, 'connectionState')
      })
      tableConnector.on('initial', data => self.emitDataToAnimationApi(data, 'initial'))
      tableConnector.on(
        'autoMuckCards',
        data => data && self.emitDataToAnimationApi(data, 'autoMuckCards'),
      )
      tableConnector.on(SFSMethods.SITOUT, data =>
        self.setUserStatedBadge(data, tableEvents.SIT_OUT),
      )
      tableConnector.on('backAction', data => self.setUserStatedBadge(data, ''))
      tableConnector.on(SFSMethods.LEAVE_SEAT, data => {
        self.userLeaveSeat(data)
        self.emitDataToAnimationApi(data, 'removeBackCard')
      })
      SFSMethods.events.map((event: string) => {
        tableConnector.on(event, data => {
          try {
            self.populateFieldsFromResponse(data, event)
          } catch (e) {
            console.info('Error: ', e, ' at responseHandler in game table model for event', event)
          }
        })
      })
      tableConnector.on('stopSpinner', () => self.emitDataToAnimationApi({}, 'stopSpinner'))
      tableConnector.on('staticCards', data => self.emitDataToAnimationApi(data, 'staticCards'))
      tableConnector.on(SFSMethods.GAME_READY, data =>
        self.emitDataToAnimationApi(data, SFSMethods.GAME_READY),
      )
      tableConnector.on('resetGameTable', () => {
        self.emitDataToAnimationApi({}, 'resetGameTable')
        self.resetPotAmounts()
      })
      tableConnector.on('tableChips', data => self.emitDataToAnimationApi(data, 'tableChips'))
      tableConnector.on('collectTableChips', () =>
        self.emitDataToAnimationApi({}, 'collectTableChips'),
      )
      tableConnector.on('resetUserBadge', () => self.resetBadge())
      tableConnector.on('winnerBalance', data => self.updateUserBalance(data))
      tableConnector.on('showStaticBackCards', data =>
        self.emitDataToAnimationApi(data, 'showStaticBackCards'),
      )
      tableConnector.on('UserJoinActionResponse', data => {
        self.populateSeatInfo(data)
      })
      tableConnector.on(SFSMethods.SEAT, data => {
        const caption = data.currentUserActionInfo.lastUserTurnAction
        if (caption === 'Call' || caption === 'Raise' || caption === 'Allin') {
          self.updateUserChips(data)
        }
      })
    })

    const setRoomDetails = (roomId, tournamentId, serverId, gameType, userId, tournamentName) => {
      self.roomId = roomId
      self.serverId = serverId
      self.tournamentId = tournamentId
      self.gameType = gameType
      self.userId = userId
      self.tournamentName = tournamentName
      console.log('self.roomId', self.roomId, self.serverId, self.tournamentId, self.gameType)
      console.log(tableConnector)
    }

    const loginRequest = flow(function*(username: string, password: string) {
      try {
        const res = yield tableConnector.loginRequest(username, password)
      } catch (err) {
        console.error('Could not login(): ', err)
      }
    })
    function joinRoomRequest(roomName: string) {
      try {
        tableConnector.joinRoomRequest(roomName)
      } catch (err) {
        console.error('error in joinRoomRequest ', err)
      }
    }
    function initRequest(session) {
      try {
        tableConnector.initRequest(
          session,
          self.roomId,
          self.tournamentId,
          self.serverId,
          self.gameType,
        )
      } catch (err) {
        console.error('Could not init(): ', err)
      }
    }
    const similarTableRequest = flow(function*(tableId, userId, gameType, lobbyId) {
      try {
        const res = yield tableConnector.similarTablesRequest(tableId, userId, gameType, lobbyId)
        console.log(res)
        return res
      } catch (err) {
        console.error('Error at similarTableRequest() in game-table-model ', err)
      }
    })
    function reserveSeatRequest(
      seatId: number,
      reserveAnySeat: boolean,
      reserve: boolean,
      room: object,
      sessionId: string,
    ) {
      try {
        tableConnector.reserveSeatRequest(
          seatId,
          reserveAnySeat,
          reserve,
          room,
          sessionId,
          self.roomId,
          self.tournamentId,
          self.serverId,
        )
      } catch (err) {
        console.error('Could not reserveSeat(): ', err)
      }
    }

    function joinGameRequest(
      seatId: number,
      buyInAmount: number,
      room: object,
      sessionId: string,
      autoBuyIn: boolean,
    ) {
      try {
        tableConnector.joinGameRequest(
          seatId,
          buyInAmount,
          room,
          sessionId,
          self.roomId,
          self.tournamentId,
          self.serverId,
          autoBuyIn,
        )
      } catch (err) {
        console.error('Could not takeSeat(): ', err)
      }
    }

    function leaveSeatRequest(room: object, sessionId: string, seatId: number) {
      try {
        tableConnector.leaveSeatRequest(
          room,
          sessionId,
          self.roomId,
          self.tournamentId,
          self.serverId,
          seatId,
        )
      } catch (err) {
        console.error('Error at leaveSeat() in game-table-model ', err)
      }
    }

    function topUpLoadRequest(isOverride: boolean, room: object, session: string, seatId: number) {
      try {
        tableConnector.topUpLoadRequest(
          isOverride,
          room,
          session,
          self.roomId,
          self.tournamentId,
          self.serverId,
          seatId,
        )
      } catch (err) {
        console.error('Error at topUpLoad() in game-table-model ', err)
      }
    }

    function topUp(topUpAmount: number, room: object, session: string) {
      try {
        tableConnector.topUpRequest(
          topUpAmount,
          room,
          session,
          self.roomId,
          self.tournamentId,
          self.serverId,
        )
      } catch (err) {
        console.error('Error at topUp() in game-table-model ', err)
      }
    }

    function chatRequest(message: string, room: object, session: string) {
      try {
        tableConnector.chatRequest(
          message,
          room,
          session,
          self.roomId,
          self.tournamentId,
          self.serverId,
        )
      } catch (err) {
        console.error('Error at chatting() in game-table-model ', err)
      }
    }

    function smileyRequest(smileyId: number, room: object, session: string) {
      try {
        tableConnector.smileyRequest(
          smileyId,
          room,
          session,
          self.roomId,
          self.tournamentId,
          self.serverId,
        )
      } catch (err) {
        console.error('Error at smiley() in game-table-model ', err)
      }
    }

    function usersProfitLoss(room: object, session: string) {
      try {
        tableConnector.userProfitLossRequest(
          room,
          session,
          self.roomId,
          self.tournamentId,
          self.serverId,
        )
      } catch (err) {
        console.error('Error at usersProfitLoss() in game-table-model ', err)
      }
    }

    function userStatistics(room: object, session: string) {
      try {
        tableConnector.userStatisticsRequest(
          room,
          session,
          self.roomId,
          self.tournamentId,
          self.serverId,
        )
      } catch (err) {
        console.error('Error at userStatistics() in game-table-model ', err)
      }
    }

    function sitOut(doSitOut: boolean, sitOutType: number, room: object, session: string) {
      try {
        tableConnector.sitOutRequest(
          doSitOut,
          sitOutType,
          room,
          session,
          self.roomId,
          self.tournamentId,
          self.serverId,
        )
      } catch (err) {
        console.error('Error at sitOut() in game-table-model ', err)
      }
    }

    function waitingListRequest(
      joinWaitingList: boolean,
      room: object,
      session: string,
      add: boolean,
    ) {
      try {
        tableConnector.waitingListRequest(
          joinWaitingList,
          room,
          session,
          self.roomId,
          self.tournamentId,
          self.serverId,
          add,
        )
      } catch (err) {
        console.error('Error at waitingList() in game-table-model ', err)
      }
    }

    function showCardRequest(
      showCardsList: [],
      room: object,
      session: string,
      showCardNo1: number,
      showCardNo2: number,
    ) {
      try {
        tableConnector.showCardsRequest(
          showCardsList,
          room,
          session,
          self.roomId,
          self.tournamentId,
          self.serverId,
          showCardNo1,
          showCardNo2,
        )
      } catch (err) {
        console.error('Error at showCards() in game-table-model ', err)
      }
    }

    function autoPostBb(
      isAutoPost: boolean,
      room: object,
      session: string,
      status: string,
      tableIndex: number,
    ) {
      try {
        tableConnector.autoPostBBRStateRequest(
          isAutoPost,
          room,
          session,
          self.roomId,
          self.tournamentId,
          self.serverId,
          status,
          tableIndex,
        )
      } catch (err) {
        console.error('Error at autoPostBb() in game-table-model ', err)
      }
    }

    function userAction(userAction: number, betAmount: number, room: object, session: string) {
      try {
        tableConnector.userActionRequest(
          userAction,
          betAmount,
          room,
          session,
          self.roomId,
          self.tournamentId,
          self.serverId,
        )
      } catch (err) {
        console.error('Error at rit() in game-table-model ', err)
      }
    }

    function runItTwiceRequest(runItTwice: boolean, room: object, session: string) {
      try {
        tableConnector.runItTwiceRequest(
          runItTwice,
          room,
          session,
          self.roomId,
          self.tournamentId,
          self.serverId,
        )
      } catch (err) {
        console.error('Error at rit() in game-table-model ', err)
      }
    }

    function playerNotesRequest(
      message: string,
      type: string,
      room: object,
      session: string,
      color: string,
    ) {
      try {
        tableConnector.playerNotesRequest(
          message,
          type,
          room,
          session,
          self.roomId,
          self.tournamentId,
          self.serverId,
          color,
        )
      } catch (err) {
        console.error('Error at playerNotes() in game-table-model ', err)
      }
    }

    function straddleRequest(straddle: boolean, room: object, session: string) {
      try {
        tableConnector.straddleRequest(
          straddle,
          room,
          session,
          self.roomId,
          self.tournamentId,
          self.serverId,
        )
      } catch (err) {
        console.error('Error at straddle() in game-table-model ', err)
      }
    }

    function advancePlayerAction(
      actionType: number,
      room: object,
      session: string,
      checkKey: number,
      betAmount: number,
    ) {
      try {
        tableConnector.advancePlayerActionRequest(
          actionType,
          room,
          session,
          self.roomId,
          self.tournamentId,
          self.serverId,
          checkKey,
          betAmount,
        )
      } catch (err) {
        console.error('Error at advancePlayerAction() in game-table-model ', err)
      }
    }

    function joinGameRequestAfterSitOut(
      doSitOut: boolean,
      sitOutType: number,
      room: object,
      session: string,
      roomId: number,
      tournamentId: number,
      serverId: number,
    ) {
      try {
        tableConnector.sitOutRequest(
          doSitOut,
          sitOutType,
          room,
          session,
          roomId,
          tournamentId,
          serverId,
        )
      } catch (err) {
        console.error('Error at joinGame() in game-table-model ', err)
      }
    }

    function quitTableRequest(room: object, session: string) {
      try {
        tableConnector.quitTableRequest(
          room,
          session,
          self.roomId,
          self.tournamentId,
          self.serverId,
        )
      } catch (err) {
        console.error('Error at quitTable() in game-table-model ', err)
      }
    }

    function disconnectGameSocket(index) {
      try {
        tableConnector.disconnectSocket(index)
        self.alreadyOpen = false
      } catch (err) {
        console.error('Error at disconnectGameSocket() in game-table-model ', err)
      }
    }

    return {
      responseHandler,
      loginRequest,
      reserveSeatRequest,
      joinGameRequest,
      leaveSeatRequest,
      topUpLoadRequest,
      topUp,
      chatRequest,
      smileyRequest,
      usersProfitLoss,
      userStatistics,
      sitOut,
      waitingListRequest,
      showCardRequest,
      autoPostBb,
      userAction,
      runItTwiceRequest,
      playerNotesRequest,
      straddleRequest,
      advancePlayerAction,
      joinGameRequestAfterSitOut,
      quitTableRequest,
      initRequest,
      joinRoomRequest,
      setRoomDetails,
      disconnectGameSocket,
      similarTableRequest,
      // getTableEvents,
    }
  })
