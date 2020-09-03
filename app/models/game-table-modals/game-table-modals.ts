import { types } from 'mobx-state-tree'
import { useState } from 'react'

const OpponentModalModel = types.model('PlayersCount').props({
  tableId: '',
  seatId: -1,
  isOpponent: false,
  isVisible: false,
})

const BuyInModalModel = types.model('GameTableModalsCommon').props({
  tableId: '',
  seatId: -1,
  isVisible: false,
})

const GameTableModalsCommonModel = types.model('GameTableModalsCommon').props({ tableId: '', isVisible: false })

export const GameTableModalsModel = types
  .model('GameTableModals')
  .props({
    showThemeSettings: false,
    showTableSettings: false,
    showTopup: false,
    showOpponentModal: types.optional(OpponentModalModel, {}),
    showGameStats: types.optional(GameTableModalsCommonModel, {}),
    showBuyIn: types.optional(BuyInModalModel, {}),
  })
  .actions(self => ({
    setShowOpponentModal(value) {
      if (value) {
        self.showOpponentModal = {
          tableId: value.tableId + '',
          seatId: value.seatId,
          isOpponent: value.isOpponent,
          isVisible: value.isVisible,
        }
      } else {
        self.showOpponentModal = {
          tableId: '',
          seatId: -1,
          isOpponent: null,
          isVisible: false,
        }
      }
    },

    setShowThemeSettings(value) {
      self.showThemeSettings = value
    },

    setShowTableSettings(value) {
      self.showTableSettings = value
    },

    setShowGameStats(value) {
      self.showGameStats = {
        tableId: value && value.tableId + '',
        isVisible: value && value.isVisible,
      }
    },

    setShowTopup(value) {
      self.showTopup = value
    },

    setShowBuyIn(value) {
      self.showBuyIn = {
        tableId: value && value.tableId + '',
        isVisible: value && value.isVisible,
        seatId: value && value.seatId,
      }
    },
  }))
