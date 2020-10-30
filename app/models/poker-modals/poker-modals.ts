import { cast, types } from 'mobx-state-tree'
import { PokerTableSettingsModel } from './poker-table-settings'

const EmptyModel = types.model('EmptyModel').props({})

const OpponentModalModel = types.model('OpponentModal').props({
  tableId: '',
  seatId: -1,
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
  seatId: -1,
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
    showPokerDrawer: types.maybeNull(EmptyModel),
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
    setShowOpponentModal(value) {
      if (value) {
        self.showOpponentModal = {
          tableId: value.tableId + '',
          seatId: value.seatId,
          isOpponent: value.isOpponent,
          isVisible: value.isVisible,
          playerInfo: value.playerInfo,
        }
      } else {
        self.showOpponentModal = {
          tableId: '',
          seatId: -1,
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
    setShowHandHistory(value) {
      self.showHandHistory = value ? {} : null
    },

    setHideOpponentModal({ isVisible }) {
      self.showOpponentModal.isVisible = isVisible
    },

    setShowThemeSettings(value) {
      self.showThemeSettings = value ? {} : null
    },

    setShowTableSettings(value) {
      self.showTableSettings = value ? {} : null
    },

    setShowPokerDrawer(value) {
      self.showPokerDrawer = value ? {} : null
    },

    setShowChatDrawer(value) {
      self.showChatDrawer = value ? {} : null
    },
    setShowMiniTourneyLobby(value) {
      self.showMiniTourneyLobby = value ? {} : null
    },
    setShowGameStats(value) {
      self.showGameStats = {
        tableId: value && value.tableId + '',
        isVisible: value && value.isVisible,
      }
    },

    setShowTopup(value) {
      self.showTopup = value ? {} : null
    },

    setShowBuyIn(value) {
      self.showBuyIn = {
        tableId: value && value.tableId + '',
        isVisible: value && value.isVisible,
        seatId: value && value.seatId,
      }
    },

    setCommonModal(tableId) {
      self.showCommonModal.tableIdList.push(tableId)
    },

    hideCommonModal(tableId) {
      self.showCommonModal.tableIdList = cast(self.showCommonModal.tableIdList.filter(id => tableId !== id))
    },

    isCommonModalVisible(tableId) {
      return self.showCommonModal.tableIdList.includes(tableId)
    },
  }))
