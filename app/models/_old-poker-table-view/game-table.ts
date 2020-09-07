import { Instance, types } from 'mobx-state-tree'
import { WinnerDetailsModel } from './winner-details'
import { Seat } from './seat'
import { CardTypeModel } from './card-type'
import { CardModel } from './card'
import { SitOutDetailsModel } from '../poker-table-view/poker-table-view-sit-out-details'
import { UserProfitModel } from '../poker-table-view/poker-table-view-user-profit-details'
import { RoomConfigModel } from '../poker-table-view/poker-table-view-room-config'
import { UserActionModel } from './user-action'
import { ThemeEngineDetailsModel } from './theme-engine'
import { TournamentMessageDetailsModel } from '../poker-table-view/poker-table-view-tourney-message-details'
import { UserGameStatisticsDetailsModel } from '../poker-table-view/poker-table-view-user-game-statistics'
import { PokerTableViewAnimationEvent } from '../poker-table-view/poker-table-view-animation-event'
import { tableActions } from './game-table.actions'
import { tableViews } from './game-table.views'
import { withRootStore } from '../extensions/with-root-store'
import { withEnvironment } from '../extensions/with-environment'

export const GameTableModel = types
  .model('GameTable')
  .extend(withEnvironment)
  .extend(withRootStore)
  .props({
    /**
     * Unique identifier for a model.
     */
    identifier: 0,

    /**
     * Table id.
     */
    roomId: types.optional(types.maybeNull(types.number), 0),

    /**
     * Tournament id.
     */
    tournamentId: types.optional(types.maybeNull(types.number), 0),

    /**
     * Server id.
     */
    serverId: types.optional(types.maybeNull(types.number), 0),

    /**
     * Server id.
     */
    lobbyId: types.optional(types.maybeNull(types.number), 0),

    /**
     * Seat id of user.
     */
    seatId: types.optional(types.maybeNull(types.number), -1),

    /**
     * A param which on true, will pick any seatId on table.
     */
    reserveAnySeat: types.optional(types.maybeNull(types.boolean), false),

    /**
     * A flag to whether reserve seat or not.
     */
    reserve: types.optional(types.maybeNull(types.boolean), false),

    /**
     * A flag to check whether seat is reserved or not.
     */
    isReserved: types.optional(types.maybeNull(types.boolean), false),

    /**
     * Any message after sending reserve seat request.
     */
    reserveSeatActionMessage: types.optional(types.maybeNull(types.string), ''),

    /**
     * Balance of the user.
     */
    balance: types.optional(types.maybeNull(types.number), 0),

    /**
     * Timer to reserve seat.
     */
    reserveTimer: types.optional(types.maybeNull(types.number), 0),

    /**
     * Minimum buy in of a table.
     */
    minBuyIn: types.optional(types.maybeNull(types.number), 0),

    /**
     * Maximum buy in of a table.
     */
    maxBuyIn: types.optional(types.maybeNull(types.number), 0),

    /**
     * Small Blind value of a table.
     */
    smallBlind: types.optional(types.maybeNull(types.number), 0),

    /**
     * Big Blind value of a table.
     */
    bigBlind: types.optional(types.maybeNull(types.number), 0),

    /**
     * The amount user is having when he sits on game table.
     */
    buyInAmount: types.optional(types.maybeNull(types.number), 0),

    /**
     * Flag whether user is on the table or not.
     */
    isSeated: types.optional(types.maybeNull(types.boolean), false),

    /**
     * Whether RIT checkbox is checked or not.
     */
    ritCheckBox: types.optional(types.maybeNull(types.boolean), false),

    /**
     * Flag whether RIT checkbox is checked or not.
     */
    isSeatLeft: types.optional(types.maybeNull(types.boolean), false),

    /**
     * Message in response.
     */
    caption: types.optional(types.maybeNull(types.string), ''),

    /**
     * Last user turn action.
     */
    lastUserTurnAction: types.optional(types.maybeNull(types.string), ''),

    /**
     * Override previous sent request which is not processed by server yet.
     */
    isOverride: types.optional(types.maybeNull(types.boolean), false),

    /**
     * Whether user wants to top up its account or not.
     */
    topUpLoad: types.optional(types.maybeNull(types.boolean), false),

    /**
     * Amount which user want to add to its balance.
     */
    topUpAmount: types.optional(types.maybeNull(types.number), 0),

    /**
     * Chips user has added.
     */
    addedChip: types.optional(types.maybeNull(types.number), 0),

    /**
     * Amount which is user have on current table.
     */
    currentTableAmount: types.optional(types.maybeNull(types.number), 0),

    /**
     * Username of the user.
     */
    userName: types.optional(types.maybeNull(types.string), ''),

    /**
     * Whether to show chat bubble when players chat with each other.
     */
    chatBubble: types.optional(types.maybeNull(types.boolean), false),

    /**
     * Id of avatar of some particular user.
     */
    avatarNumber: types.optional(types.maybeNull(types.number), 0),

    /**
     * Id of smiley to show.
     */
    smileyId: types.optional(types.maybeNull(types.number), 0),

    /**
     * Seat id of user on whose avatar smiley will be displayed.
     */
    smileySeatId: types.optional(types.maybeNull(types.number), 0),

    /**
     * Cards of user.
     */
    playedHands: types.optional(types.maybeNull(types.number), 0),

    /**
     * Cards of winner.
     */
    wonHands: types.optional(types.maybeNull(types.number), 0),

    /**
     * Total buy in amount of user.
     */
    totalBuyIn: types.optional(types.maybeNull(types.number), 0),

    /**
     * Whether user wants to si tout or not.
     */
    doSitOut: types.optional(types.maybeNull(types.boolean), false),

    /**
     * Id to identify type of sit out.
     */
    sitOutType: types.optional(types.maybeNull(types.number), 0),

    /**
     * Whether user wants to join waiting list or not.
     */
    joinWaitingList: types.optional(types.maybeNull(types.boolean), false),

    /**
     * Position where user is seating.
     */
    userPosition: types.optional(types.maybeNull(types.number), 0),

    /**
     * Whether some particular user joined the waiting list or not.
     */
    userJoinedWaitingList: types.optional(types.maybeNull(types.boolean), false),

    /**
     * Whether to show join waiting list button or not.
     */
    showJoinWaitListButton: types.optional(types.maybeNull(types.boolean), false),

    /**
     * Length of waiting list.
     */
    waitListSize: types.optional(types.maybeNull(types.number), 0),

    /**
     * Whether to post big blind automatically or not.
     */
    isAutoPostBB: types.optional(types.maybeNull(types.boolean), false),

    /**
     * Whether to post big blind automatically or not.
     */
    autoPostBB: types.optional(types.maybeNull(types.boolean), false),

    /**
     * Whether to show auto post BB button or not.
     */
    showAutoPostBB: types.optional(types.maybeNull(types.boolean), false),

    /**
     * User action.
     */
    userAction: types.optional(types.maybeNull(types.number), 0),

    /**
     * User bet amount.
     */
    betAmount: types.optional(types.maybeNull(types.number), 0),

    /**
     * User chips.
     */
    userChips: types.optional(types.maybeNull(types.number), 0),

    /**
     * Total pot amount.
     */
    totalPotAmount: types.optional(types.maybeNull(types.number), 0),

    /**
     * Id of advance user action.
     */
    advanceActionId: types.optional(types.maybeNull(types.number), 0),

    /**
     * Current user turn id.
     */
    whoseTurn: types.optional(types.maybeNull(types.string), ''),

    /**
     * Timer counter.
     */
    turnTime: 0,

    /**
     * Timer name.
     */
    timerName: '',

    /**
     * Id of user action.
     */
    actionType: 0,

    /**
     * Whether the response is successful or not.
     */
    isSuccess: false,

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
    sitOutMap: types.optional(SitOutDetailsModel, {}),

    /**
     * Details of user cards.
     */
    userCardListMap: types.optional(types.array(CardModel), []),

    /**
     * Details of user profit.
     */
    userProfitList: types.optional(types.array(UserProfitModel), []),

    /**
     * Flag to load things afterwards.
     */
    wait: types.optional(types.maybeNull(types.boolean), false),

    /**
     * Current time stamp.
     */
    time: types.optional(types.maybeNull(types.number), 0),

    /**
     * Whether the table is RIT or not.
     */
    rit: types.optional(types.maybeNull(types.boolean), false),

    /**
     * Winner details.
     */
    WinnerDataList: types.optional(types.array(WinnerDetailsModel), []),

    /**
     * Seat id of dealer.
     */
    dealerSeatId: types.optional(types.maybeNull(types.number), 0),

    /**
     * Seat id of small blind.
     */
    smallBlindSeatId: types.optional(types.maybeNull(types.number), 0),

    /**
     * Seat id of big blind.
     */
    bigBlindSeatId: types.optional(types.maybeNull(types.number), 0),

    /**
     * Seat id of straddle.
     */
    straddleSeatId: types.optional(types.maybeNull(types.number), 0),

    /**
     * Table id.
     */
    tableId: types.optional(types.maybeNull(types.number), 0),

    /**
     * Whether the open table has any games left on it or not.
     */
    isActive: types.optional(types.maybeNull(types.boolean), false),

    /**
     * Game type.
     */
    gameId: types.optional(types.maybeNull(types.number), 0),

    /**
     * Seat id of user whose turn is there.
     */
    whoseTurnSeatId: types.optional(types.maybeNull(types.number), 0),

    /**
     * Cards to display on table.
     */
    dealerCards: types.maybeNull(types.optional(CardTypeModel, {})),

    /**
     * Cards to display on RIT table.
     */
    dealerCardsRit: types.maybeNull(types.optional(CardTypeModel, {})),

    /**
     * User cards.
     */
    holeCardDataList: types.array(CardModel),

    /**
     * All the information of all players seating on table.
     */
    seatInfoDataList: types.optional(types.array(Seat), []),

    /**
     * List of cards on table.
     */
    dealerCardsList: types.maybeNull(types.optional(CardTypeModel, {})),

    /**
     * List of RIT cards on table.
     */
    dealerCardsRitList: types.maybeNull(types.optional(CardTypeModel, {})),

    /**
     * Chat message.
     */
    chatMessage: types.optional(types.maybeNull(types.string), ''),

    /**
     * Player notes.
     */
    notes: types.optional(types.maybeNull(types.string), ''),

    /**
     * The options to display to user when his turns come.
     */
    userTurnOptions: types.maybeNull(types.optional(types.frozen(), {})),

    /**
     * Whether the table is straddle type or not.
     */
    straddle: types.optional(types.maybeNull(types.boolean), false),

    /**
     * Game type.
     */
    gameType: types.optional(types.maybeNull(types.number), 0),

    /**
     * Whether game table is loaded or not.
     */
    gameTableIsLoaded: false,

    /**
     * List of tables.
     */
    room: types.maybeNull(types.map(types.frozen({}))),

    /**
     * The action some particular user performs during his turn.
     */
    currentUserActionInfo: types.maybeNull(UserActionModel),

    /**
     * Theme config of table.
     */
    themeEngine: types.optional(ThemeEngineDetailsModel, {}),

    /**
     * Details of table.
     */
    roomSpecs: types.optional(RoomConfigModel, {}),

    /**
     * Time after which game will start.
     */
    timeToStartGameInSec: 0,

    /**
     * Previous user turn.
     */
    prvWhoseTurn: types.optional(types.maybeNull(types.string), ''),

    /**
     * Previous user timer name.
     */
    prvTimerName: types.optional(types.maybeNull(types.string), ''),

    /**
     * Previous user time.
     */
    prvTurnTime: types.optional(types.maybeNull(types.number), 0),

    /**
     * Previous user time counter.
     */
    timeCounter: types.optional(types.maybeNull(types.number), 100),

    /**
     * Whether selected table is already open or not.
     */
    alreadyOpen: false,

    /**
     * Name of the tournament.
     */
    tournamentName: '',

    /**
     * Seat id of the new user reserving the seat on the table.
     */
    newUserReserveSeatId: -1,

    /**
     * Messages details we get in between tournament games.
     */
    tournamentMessageDetails: types.optional(TournamentMessageDetailsModel, {}),

    /**
     * User statistics of current playing games.
     */
    userGameStatisticsDetails: types.optional(UserGameStatisticsDetailsModel, {}),

    /**
     * Player notes for self player.
     */
    playerNotes: types.frozen(),

    /**
     * Cards to show on user avatar.
     */
    userCards: types.optional(types.array(types.string), []),

    /**
     * Whether user is playing or not.
     */
    isPlaying: false,

    /**
     * Show hide buyIn popup on game table.
     */
    showHideBuyIn: false,

    /**
     * Whether socket is connected or not.
     */
    isSocketConnected: false,

    /**
     * Whether table DOM is ready or not.
     */
    isTableDomReady: false,

    /**
     * Is table visible on screen.
     */
    isVisible: false,

    /**
     * Table animation pending events queue.
     */
    eventQueue: types.array(PokerTableViewAnimationEvent),
  })
  .views(tableViews)
  .actions(tableActions)

export interface GameTable extends Instance<typeof GameTableModel> {}
