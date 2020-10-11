import { flow, getParent, types } from 'mobx-state-tree'
import { Storage } from '@utils'
import { RootStore } from '@models'

const ASYNC_STORAGE_TABLE_SETTINGS = 'TABLE_SETTINGS'

const fixedMin = 0
const fixedMax = 1000

export const PokerTableSettingsModel = types
  .model('PokerTableSettings')
  .props({
    raiseButtonsLabels: types.array(types.string),
    raiseLabel: 0,
    preFlopLabels: types.optional(types.array(types.number), [2, 3, 6]),
    postFlopLabels: types.optional(types.array(types.number), [20, 50, 75]),
    raisestep: 1,
    isBBFormat: false,
  })
  .views(self => ({
    get table() {
      return getParent<RootStore>(self, 2).PokerTables.getActiveTable()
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
  .actions(self => {
    const saveTableSettings = flow(function*(tableSettings: any) {
      const { listSwitchItems, preFlop, postFlop } = tableSettings

      self.preFlopLabels = preFlop.map(ele => Number(ele.value))
      self.postFlopLabels = postFlop.map(ele => Number(ele.value))
      self.isBBFormat = tableSettings.listSwitchItems[1].isSelected

      const updatedData = yield Storage.load(ASYNC_STORAGE_TABLE_SETTINGS, false)
      const isTableSettingsSame = JSON.stringify(updatedData) === JSON.stringify(tableSettings)
      if (!isTableSettingsSame) {
        updatedData && (tableSettings = Object.assign(updatedData, tableSettings))
        yield Storage.save(ASYNC_STORAGE_TABLE_SETTINGS, tableSettings, false)
      }
    })

    const loadTableSettings = flow(function*() {
      const loadedTableSettingsData = yield Storage.load(ASYNC_STORAGE_TABLE_SETTINGS, false)
      return loadedTableSettingsData || null
    })

    const getSliderValueFromRaiseValue = (rangeMinMaxValue, value) => {
      const { min, max } = rangeMinMaxValue

      const factor = fixedMax / (max - min)
      return Math.ceil(factor * (value - min))
    }

    const getRaiseValueFromSliderValue = (rangeMinMaxValue, value) => {
      const { min, max } = rangeMinMaxValue

      const factor = (max - min) / fixedMax
      return Math.ceil(factor * value + min)
    }

    const onSliderIncrease = () => {
      self.raiseLabel = Math.ceil(self.raiseLabel + self.table.bigBlind)
    }

    const onSliderDecrease = () => {
      self.raiseLabel = Math.ceil(self.raiseLabel - self.table.bigBlind)
    }

    const setRaiseValue = value => {
      self.raiseLabel = Math.ceil(value)
    }

    const onRaisePresetPress = index => {
      let raiseStep
      const preset = self.table.flopValue
      if (preset === 'preFlop') {
        raiseStep = self.table.bigBlind
        self.raiseLabel = Math.ceil(self.preFlopLabels[index] * raiseStep)
      } else {
        raiseStep = self.table.totalPotAmount
        self.raiseLabel = Math.ceil((self.postFlopLabels[index] / 100) * raiseStep)
      }
    }

    return {
      saveTableSettings,
      loadTableSettings,
      getSliderValueFromRaiseValue,
      getRaiseValueFromSliderValue,
      onRaisePresetPress,
      onSliderIncrease,
      onSliderDecrease,
      setRaiseValue,
    }
  })
