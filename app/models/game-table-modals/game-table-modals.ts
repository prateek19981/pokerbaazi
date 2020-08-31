import { types } from 'mobx-state-tree'
import { useState } from 'react'

const OpponentModalModel = types.model('PlayersCount').props({
  tableId: types.maybeNull(types.string),
  seatId: -1,
  isOpponent: types.maybeNull(types.boolean),
  isVisible: false,
})
const BuyInModalModel = types.model('GameTableModalsCommon').props({
  tableId: types.maybeNull(types.string),
  seatId: -1,
  isVisible: types.maybeNull(types.boolean),
})

const GameTableModalsCommonModel = types
  .model('GameTableModalsCommon')
  .props({ tableId: types.maybeNull(types.string), isVisible: types.maybeNull(types.boolean) })

export const GameTableModalsModel = types
  .model('GameTableModals')
  .props({
    showOpponentModal: types.optional(types.maybeNull(OpponentModalModel), null),
    showThemeSettings: false,
    showTableSettings: false,
    showGameStats: types.optional(types.maybeNull(GameTableModalsCommonModel), null),
    showTopup: types.optional(types.maybeNull(GameTableModalsCommonModel), null),
    showBuyIn: types.optional(types.maybeNull(BuyInModalModel), null),
  })
  .actions(self => ({
    setShowOpponentModal(value) {
      if (value) {
        self.showOpponentModal = {
          tableId: value.tableId + '',
          seatId: value.seatId,
          isOpponent: value.isOpponent,
          isVisible: true,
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
      self.showTopup = {
        tableId: value && value.tableId + '',
        isVisible: value && value.isVisible,
      }
    },
    setShowBuyIn(value) {
      self.showBuyIn = {
        tableId: value && value.tableId + '',
        isVisible: value && value.isVisible,
        seatId: value && value.seatId,
      }
    },
  }))
