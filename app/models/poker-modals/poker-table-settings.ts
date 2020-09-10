import { flow, getParent, types } from 'mobx-state-tree'
import { Storage } from '@utils'
import { RootStore } from '@models'

const ASYNC_STORAGE_TABLE_SETTINGS = 'TABLE_SETTINGS'

export const PokerTableSettingsModel = types
  .model('PokerTableSettings')
  .props({
    raiseButtonsLabels: types.array(types.string),
    raiseLabel: 0,
    preFlopLabels: types.array(types.number),
    postFlopLabels: types.array(types.number),
    raisestep: 1,
  })
  .views(self => ({
    get preFlopLabel() {
      return self.preFlopLabels.map(ele => ele + 'BB')
    },

    get postFlopLabel() {
      return self.postFlopLabels.map(ele => ele + '%')
    },

    get raiseLabelValue() {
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

    const getRaiseLabel = rangeMinMaxValue => {}
    const getSliderValueFromRaiseValue = (rangeMinMaxValue, round) => {}
    const getRaiseValueFromSliderValue = (rangeMinMaxValue, round) => {}
    const getRaisePresetLabels = () => {}

    const onRaisePresetPress = index => {
      const table = getParent<RootStore>(self, 3).PokerTableMain.activeTable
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
      getRaiseLabel,
      getSliderValueFromRaiseValue,
      getRaiseValueFromSliderValue,
      getRaisePresetLabels,
      onRaisePresetPress,
    }
  })
