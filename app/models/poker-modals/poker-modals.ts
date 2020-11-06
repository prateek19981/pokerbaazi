import { cast, types } from 'mobx-state-tree'
import { PokerTableSettingsModel } from './poker-table-settings'

const EmptyModel = types.model('EmptyModel').props({})

const OpponentModalModel = types.model('OpponentModal').props({
  tableId: '',
  userSeatId: -1,
  isOpponent: false,
  isVisible: false,
  playerInfo: types.frozen({
    userName: '',
    level: '',
    avatarId: 0,
  }),
})

const BuyInModalModel = types.model('BuyInModal').props({
  tableId: '',
  userSeatId: -1,
  isVisible: false,
})

const CommonModalModel = types
  .model('CommonModal')
  .props({
    tableIdList: types.array(types.number),
  })
  .views(self => ({
    isVisible(tableId) {
      return self.tableIdList.includes(tableId)
    },
  }))

const GamePokerModalsCommonModel = types.model('GamePokerModalsCommon').props({
  tableId: '',
  isVisible: false,
})

export const PokerModalsModel = types
  .model('PokerModals')
  .props({
    pokerTableSettings: types.optional(PokerTableSettingsModel, {}),
    showThemeSettings: types.maybeNull(EmptyModel),
    showTableSettings: types.maybeNull(EmptyModel),
    showTopup: types.maybeNull(EmptyModel),
    showOpponentModal: types.optional(OpponentModalModel, {}),
    showGameStats: types.optional(GamePokerModalsCommonModel, {}),
    showBuyIn: types.optional(BuyInModalModel, {}),
    showCommonModal: types.optional(CommonModalModel, {}),
    showPokerMenu: types.maybeNull(EmptyModel),
    showChatDrawer: types.maybeNull(EmptyModel),
    showHandHistory: types.maybeNull(EmptyModel),
    showMiniTourneyLobby: types.maybeNull(EmptyModel)
  })
  .views(self => ({
    get getPokerTableSettings() {
      return self.pokerTableSettings
    },
  }))
  .actions(self => ({
    setShowOpponentModal: (value) => {
      if (value) {
        self.showOpponentModal = {
          tableId: value.tableId + '',
          userSeatId: value.seatId,
          isOpponent: value.isOpponent,
          isVisible: value.isVisible,
          playerInfo: value.playerInfo,
        }
      } else {
        self.showOpponentModal = {
          tableId: '',
          userSeatId: -1,
          isOpponent: null,
          isVisible: false,
          playerInfo: {
            userName: '',
            level: '',
            avatarId: 0,
          },
        }
      }
    },

    setShowGameStats: (value) => {
      self.showGameStats = {
        tableId: value && value.tableId + '',
        isVisible: value && value.isVisible,
      }
    },

    setShowBuyIn: (value) => {
      self.showBuyIn = {
        tableId: value && value.tableId + '',
        isVisible: value && value.isVisible,
        userSeatId: value && value.seatId,
      }
    },

    setShowHandHistory: (value) => { self.showHandHistory = value ? {} : null },

    setHideOpponentModal: ({ isVisible }) => { self.showOpponentModal.isVisible = isVisible },

    setShowThemeSettings: (value) => { self.showThemeSettings = value ? {} : null },

    setShowTableSettings: (value) => { self.showTableSettings = value ? {} : null },

    setShowPokerMenu: (value) => { self.showPokerMenu = value ? {} : null },

    setShowChatSidebar: (value) => { self.showChatDrawer = value ? {} : null },

    setShowMiniTourneyLobby: (value) => { self.showMiniTourneyLobby = value ? {} : null },

    setShowTopup: (value) => { self.showTopup = value ? {} : null },

    setCommonModal: (tableId) => { self.showCommonModal.tableIdList.push(tableId) },

    hideCommonModal: (tableId) => { self.showCommonModal.tableIdList = cast(self.showCommonModal.tableIdList.filter(id => tableId !== id)) },

    isCommonModalVisible: (tableId) => { return self.showCommonModal.tableIdList.includes(tableId) },

  }))
