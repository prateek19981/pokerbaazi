import { types } from 'mobx-state-tree'
import { withRootStore } from '../extensions/with-root-store'
import { FlatList, ScrollView } from 'react-native'
import { Logger } from '@services'
const plotlineActions = (self) => ({
  setAutoscrollRef: (scrollRef: React.RefObject<ScrollView | FlatList>) => {
    try {
      self.autoScrollScreenRef = scrollRef
    } catch (e) {
      Logger.log("Error in Plotline Store - setAutoscrollRef", e)
    }
  },
  clearAutoscrollRef: () => {
    self.autoScrollScreenRef = null
  },
  addScreenLayout: (layoutName: string, layoutY) => {
    self.screenLayouts[layoutName] = layoutY
  }

})

export const PlotlineStore = types
  .model('PlotlineStore')
  .extend(withRootStore)
  .actions(plotlineActions)
  .volatile(() => ({
    autoScrollScreenRef: null,
    screenLayouts: {},
  }))
