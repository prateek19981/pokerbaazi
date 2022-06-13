import { types } from 'mobx-state-tree'

export const AppStateModel = types
  .model('AppStateModel', {
    // showInitialHowToPlayPoker: types.optional(types.boolean, true)
  })
  .volatile(() => ({
    // REMOVE volatile state and enable the props to persist the state
    showInitialHowToPlayPoker: false,
  }))
  .actions((self) => ({
    setShowInitialHowToPlayPoker: (value: boolean) => {
      if (self.showInitialHowToPlayPoker !== value) {
        self.showInitialHowToPlayPoker = value
      }
    },
  }))
