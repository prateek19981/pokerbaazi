import { flow, getParent, types } from 'mobx-state-tree'
import { Storage } from '@utils'
import { RootStore } from '@models'

const ASYNC_STORAGE_TABLE_SETTINGS = 'TABLE_SETTINGS'

export const PokerTableSettingsModel = types
  .model('PokerTableSettings')
  .props({
    raiseButtonsLabels: types.array(types.string),
    raiseLabel: 0,
    preFlopLabels: types.optional(types.array(types.number), [2, 3, 6]),
    postFlopLabels: types.optional(types.array(types.number), [20, 50, 75]),
    raisestep: 1,
  })
  .views(self => ({
    getRaisePresetLabels(flop) {
      if (flop === 'preFlop') return self.preFlopLabels.map(ele => ele + 'BB')
      else return self.postFlopLabels.map(ele => ele + '%')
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

    const getSliderValueFromRaiseValue = (rangeMinMaxValue, round, value) => {
      const { min, max } = rangeMinMaxValue
      const fixedMin = 0
      const fixedMax = 1000
      //
      // return ((max - min) / (fixedMax - fixedMin)) * (value - fixedMin) + min

      const percent = (value - min) / (max - min)
      return percent * (fixedMax - fixedMin) + fixedMin
    }

    const getRaiseValueFromSliderValue = (rangeMinMaxValue, round, value) => {
      const { min, max } = rangeMinMaxValue
      const fixedMin = 0
      const fixedMax = 1000
      //
      // return ((max - min) / (fixedMax - fixedMin)) * (value - fixedMin) + min

      const percent = (value - fixedMin) / (fixedMax - fixedMin)
      return percent * (max - min) + min
    }

    const onSliderIncrease = () => {
      const table = getParent<RootStore>(self, 2).PokerTableMain.activeTable
      self.raiseLabel += table.bigBlind
    }

    const onSliderDecrease = () => {
      const table = getParent<RootStore>(self, 2).PokerTableMain.activeTable
      self.raiseLabel -= table.bigBlind
    }

    const setRaiseValue = value => {
      self.raiseLabel = value
    }

    const onRaisePresetPress = index => {
      const table = getParent<RootStore>(self, 2).PokerTableMain.activeTable
      let raiseStep
      const preset = table.flopValue
      if (preset === 'preFlop') {
        raiseStep = table.bigBlind
        self.raiseLabel = Math.ceil(self.preFlopLabels[index] * raiseStep)
      } else {
        raiseStep = table.totalPotAmount
        self.raiseLabel = Math.ceil(self.preFlopLabels[index] * raiseStep)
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
