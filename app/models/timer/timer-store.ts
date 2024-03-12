import { flow, types } from 'mobx-state-tree'

import { withRootStore } from '../../models/extensions/with-root-store'

export const TimerModel = types
  .model('Timer')
  .extend(withRootStore)
  .volatile(() => ({
    timerValue: 0,
    timerId: null,
    timerActiveScreens: [],
  }))
  .actions((self) => ({
    setTimerValue: () => {
      self.timerValue = self.timerValue + 1
    }
  }))
  .actions((self) => ({
    startTimer: (screenId = 'TimerScreen') => {
      self.timerActiveScreens = [...self.timerActiveScreens, screenId]
      if (!self.timerId) {
        self.timerId = setInterval(() => {
          self.setTimerValue()
        }, 1000)
      }
    },
    stopTimer: (screenId = 'TimerScreen') => {
      const filteredScreen = self.timerActiveScreens.filter(e => e !== screenId)
      self.timerActiveScreens = filteredScreen
      if (!filteredScreen.length) {
        self.timerId && clearInterval(self.timerId)
        self.timerId = null
      }
    }
  }))
