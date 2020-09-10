import { Instance, types } from 'mobx-state-tree'
import { PokerTableViewRoomConfigModel } from './poker-table-view-room-config'
import { PokerTableViewUserProfitDetailsModel } from './poker-table-view-user-profit-details'
import { PokerTableViewUserGameStatisticsDetailsModel } from './poker-table-view-user-game-statistics'
import { PokerTableViewTourneyMessageDetailsModel } from './poker-table-view-tourney-message-details'
import { PokerTableViewSitOutDetailsModel } from './poker-table-view-sit-out-details'
import { pokerTableViewActions } from './poker-table-view.actions'
import { pokerTableViews } from './poker-table-view.views'
import { withEnvironment } from '../extensions/with-environment'
import { withRootStore } from '../extensions/with-root-store'
import { PokerTableViewAnimationEventModel } from './poker-table-view-animation-event'

export const PokerTableViewModel = types
  .model('PokerTableView')
  .extend(withEnvironment)
  .extend(withRootStore)
  .props({
    /**
     * Unique identifier for a model.
     */
    identifier: 0,

    /**
     * Unique identifier for a model.
     */
    index: -1,

    /**
     * Whether socket is connected or not.
     */
    isConnected: false,

    /**
     * Whether game table is initialized or not.
     */
    isInitialized: false,

    /**
     * Whether table DOM is ready or not.
     */
    isDomReady: false,

    /**
     * Should events added to queue.
     */
    shouldQueueEvents: true,

    /**
     * Whether seat information is received or not.
     */
    isSeatInfoReceived: false,

    /**
     * Whether the table is straddle type or not.
     */
    straddle: types.optional(types.maybeNull(types.boolean), false),

    /**
     * Whether the table is RIT or not.
     */
    rit: types.optional(types.maybeNull(types.boolean), false),

    /**
     * Room id.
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
     * Lobby id.
     */
    lobbyId: types.optional(types.maybeNull(types.number), 0),

    /**
     * Game type.
     */
    gameType: types.optional(types.maybeNull(types.number), 0),

    /**
     * Details of table.
     */
    roomSpecs: types.optional(PokerTableViewRoomConfigModel, {}),

    /**
     * Player notes for self player.
     */
    playerNotes: types.frozen(),

    /**
     * Small Blind value of a table.
     */
    smallBlind: types.optional(types.maybeNull(types.number), 0),

    /**
     * Big Blind value of a table.
     */
    bigBlind: types.optional(types.maybeNull(types.number), 0),

    /**
     * A flag to check whether seat is reserved or not.
     */
    isReserved: types.optional(types.maybeNull(types.boolean), false),

    /**
     * Message on reserving seat.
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
     * Seat id of user whose turn is there.
     */
    whoseTurnSeatId: types.optional(types.maybeNull(types.number), 0),

    /**
     * Minimum buy in of a table.
     */
    minBuyIn: types.optional(types.maybeNull(types.number), 0),

    /**
     * Maximum buy in of a table.
     */
    maxBuyIn: types.optional(types.maybeNull(types.number), 0),

    /**
     * Seat id of the new user reserving the seat on the table.
     */
    newUserReserveSeatId: -1,

    /**
     * Details of user profit.
     */
    userProfitList: types.optional(types.array(PokerTableViewUserProfitDetailsModel), []),

    /**
     * User statistics of current playing games.
     */
    userGameStatisticsDetails: types.optional(PokerTableViewUserGameStatisticsDetailsModel, {}),

    /**
     * Messages details we get in between tournament games.
     */
    tournamentMessageDetails: types.optional(PokerTableViewTourneyMessageDetailsModel, {}),

    /**
     * Seat id of user.
     */
    seatId: types.optional(types.maybeNull(types.number), -1),

    /**
     * The amount user is having when he sits on game table.
     */
    buyInAmount: types.optional(types.maybeNull(types.number), 0),

    /**
     * Flag whether user is on the table or not.
     */
    isSeated: types.optional(types.maybeNull(types.boolean), false),

    /**
     * Seat id of user whose turn is there.
     */
    currentTurnSeatId: types.optional(types.maybeNull(types.number), -2),

    /**
     * Remaining time of user turn.
     */
    timerCounter: types.optional(types.maybeNull(types.number), -2),

    /**
     * Whether RIT checkbox is checked or not.
     */
    ritCheckBox: types.optional(types.maybeNull(types.boolean), false),

    /**
     * Whether user wants to top up its account or not.
     */
    topUpLoad: types.optional(types.maybeNull(types.boolean), false),

    /**
     * Message regarding top up availability.
     */
    topUpAvailabilityMessage: types.optional(types.maybeNull(types.string), ''),

    /**
     * Details of all sit out options for user.
     */
    sitOutMap: types.optional(PokerTableViewSitOutDetailsModel, {}),

    /**
     * Cards to show on user avatar.
     */
    userCards: types.optional(types.array(types.string), []),

    /**
     * Whether user is playing or not.
     */
    isPlaying: false,

    /**
     * Chips user has added.
     */
    addedChips: types.optional(types.maybeNull(types.number), 0),

    /**
     * Amount which is user have on current table.
     */
    currentTableAmount: types.optional(types.maybeNull(types.number), 0),

    /**
     * Message after topup is successfull.
     */
    topUpMessage: types.optional(types.maybeNull(types.string), ''),

    /**
     * Table animation pending events queue.
     */
    eventQueue: types.array(PokerTableViewAnimationEventModel),

    /**
     * Whether it is a pre-flop or post-flop.
     */
    flopValue: types.optional(types.enumeration(['preFlop', 'postFlop']), 'postFlop'),

    /**
     * Total pot amount on table.
     */
    totalPotAmount: 0,
  })
  .actions(pokerTableViewActions)
  .views(pokerTableViews)

export interface PokerTableView extends Instance<typeof PokerTableViewModel> {}
