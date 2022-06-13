import { types } from 'mobx-state-tree'

export const AppStateModel = types
  .model('AppStateModel', {
    showInitialHowToPlayPoker: types.optional(types.boolean, true)
  })
  .actions(self => ({
    showInitialHowToPlayPokerModal: (value:boolean) => {
      if (self.showInitialHowToPlayPoker !== value) {
        self.showInitialHowToPlayPoker = value
      }
    }
  }))
