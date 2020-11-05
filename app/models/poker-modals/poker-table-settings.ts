import { flow, types } from 'mobx-state-tree'
import { Storage } from '@utils'
import { RootStore } from '@models'
import { withEnvironment } from '../extensions/with-environment'
import { withRootStore } from '../extensions/with-root-store'

const ASYNC_STORAGE_TABLE_SETTINGS = 'TABLE_SETTINGS'

const fixedMin = 0
const fixedMax = 1000

export const PokerTableSettingsModel = types
  .model('PokerTableSettings')
  .extend(withEnvironment)
  .extend(withRootStore)
  .props({
    raiseButtonsLabels: types.array(types.string),
    raiseLabel: 0,
    minRaiseLabel: 0,
    maxRaiseLabel: 0,
    preFlopLabels: types.optional(types.array(types.number), [2, 3, 6]),
    postFlopLabels: types.optional(types.array(types.number), [20, 50, 75]),
    raisestep: 1,
    useBigBlindFormat: false,
  })
  .views(self => ({
    get table() {
      return self.rootStore.PokerTables.getActiveTable()
    },
  }))
  .views(self => ({
    getRaisePresetLabels() {
      if (self.table) {
        const flop = self.table.flopValue
        if (flop === 'preFlop') return self.preFlopLabels.map(ele => ele + 'BB')
        else return self.postFlopLabels.map(ele => ele + '%')
      }
      return []
    },

    get raiseValue() {
      return self.raiseLabel
    },
  }))
  .actions(self => ({
    saveTableSettings: flow(function*(tableSettings: any) {
      const { listSwitchItems, preFlop, postFlop } = tableSettings

      self.preFlopLabels = preFlop.map(ele => Number(ele.value))
      self.postFlopLabels = postFlop.map(ele => Number(ele.value))
      self.useBigBlindFormat = tableSettings.listSwitchItems[1].isSelected

      const updatedData = yield Storage.load(ASYNC_STORAGE_TABLE_SETTINGS, false)
      const isTableSettingsSame = JSON.stringify(updatedData) === JSON.stringify(tableSettings)
      if (!isTableSettingsSame) {
        updatedData && (tableSettings = Object.assign(updatedData, tableSettings))
        yield Storage.save(ASYNC_STORAGE_TABLE_SETTINGS, tableSettings, false)
      }
    }),

    loadTableSettings: flow(function*() {
      const loadedTableSettingsData = yield Storage.load(ASYNC_STORAGE_TABLE_SETTINGS, false)
      return loadedTableSettingsData || null
    }),

    getSliderValueFromRaiseValue: (rangeMinMaxValue, value) => {
      const { min, max } = rangeMinMaxValue

      const factor = fixedMax / (max - min)
      return Math.ceil(factor * (value - min))
    },

    getRaiseValueFromSliderValue: (rangeMinMaxValue, value) => {
      const { min, max } = rangeMinMaxValue

      const factor = (max - min) / fixedMax
      return Math.ceil(factor * value + min)
    },

    onSliderIncrease: () => { self.raiseLabel = Math.ceil(self.raiseLabel + self.table.bigBlind) },

    onSliderDecrease: () => { self.raiseLabel = Math.ceil(self.raiseLabel - self.table.bigBlind) },

    setRaiseValue: value => { self.raiseLabel = Math.ceil(value) },

    onRaisePresetPress: index => {
      let raiseStep
      const preset = self.table.flopValue
      if (preset === 'preFlop') {
        raiseStep = self.table.bigBlind
        const value = Math.ceil(self.preFlopLabels[index] * raiseStep)

        if (value > self.maxRaiseLabel) self.raiseLabel = self.maxRaiseLabel
        else if (value < self.minRaiseLabel) self.raiseLabel = self.minRaiseLabel
        else self.raiseLabel = value
        // self.raiseLabel = (value > self.maxRaiseLabel || value < self.minRaiseLabel) ? self.raiseLabel : value
      } else {
        raiseStep = self.table.totalPotAmount
        const value = Math.ceil((self.postFlopLabels[index] / 100) * raiseStep)
        if (value > self.maxRaiseLabel) self.raiseLabel = self.maxRaiseLabel
        else if (value < self.minRaiseLabel) self.raiseLabel = self.minRaiseLabel
        else self.raiseLabel = value
        // self.raiseLabel = (value > self.maxRaiseLabel || value < self.minRaiseLabel) ? self.raiseLabel : value
      }
    },

    setRaiseLabelRange: (min, max) => {
      self.minRaiseLabel = Math.ceil(min)
      self.maxRaiseLabel = Math.ceil(max)
    }
  }))
