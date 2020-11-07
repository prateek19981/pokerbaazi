import { Instance, flow, types } from 'mobx-state-tree'
import { TableConnector } from '@services'
import { RootStore } from '@models'
import { withEnvironment } from '../extensions/with-environment'
import { withRootStore } from '../extensions/with-root-store'

const pokerTableProps = {
  id: types.identifier,
  roomId: types.integer,
  gameId: types.integer,
  tournamentId: types.integer,
  serverId: types.integer,
  lobbyId: types.integer,
  gameType: types.integer,
  serverUrl: types.maybeNull(types.string),
}

const pokerTableInstances = (self) => ({
  connector: TableConnector,
})

const pokerTableInitState = (self) => ({
  connected: false,
  initialized: false,
  pointsReady: false,
  spawnBlocks: false,
  hideBlocker: false,
})

const pokerTableGameState = (self) => ({
  gameTitle: '',
  gameNumberOfSeats: 2,
  gameNumberOfCards: 2,
  openCards: [],
  userCards: [],
  userSeated: false,
  userInGame: false,
  userSeatId: null,
  turnSeatId: null,
  playerInfo: [],
})

const pokerTableStateHooks = (self) => ({

  afterAttach: flow(function*() {
    // Nothing here...
  }),

  beforeDetach: flow(function*() {
    // Nothing here...
  }),

})

const pokerTableSetActions = (self) => ({

  setConnected: (value: boolean) => {
    self.connected = value
  },

  setInitialized: (value: boolean) => {
    self.initialized = value
  },

  setPointsReady: (value: boolean) => {
    self.pointsReady = value
  },

  setSpawnBlocks: (value: boolean) => {
    self.spawnBlocks = value
  },

  setHideBlocker: (value: boolean) => {
    self.hideBlocker = value
  },

  setShouldQueueEvents: (value: boolean) => {
    if (value !== self.shouldQueueEvents) {
      self.shouldQueueEvents = value
    }
  },

})

const pokerTableViews = (self) => ({

  get c(): TableConnector {
    return self.connector
  },

  get tableTabCards() {
    return self.userCards && self.userCards.length ? self.userCards : null
  },

  get tableTabTimer() {
    return self.userInGame && self.seatId === self.turnSeatId
  },

})

export const PokerTableViewModel = types
  .model('PokerTableView')
  .extend(withEnvironment)
  .extend(withRootStore)
  .props(pokerTableProps)
  .volatile(pokerTableInstances)
  .volatile(pokerTableInitState)
  .volatile(pokerTableGameState)
  .actions(pokerTableStateHooks)
  .actions(pokerTableSetActions)
  .views(pokerTableViews)

export interface PokerTableView extends Instance<typeof PokerTableViewModel> {}
