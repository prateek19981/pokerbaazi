import { types } from 'mobx-state-tree'

export const AppStateModel = types
  .model('AppStateModel', {
    showInitialHowToPlayPokerModal: types.optional(types.boolean, true)
  })
  .actions(self => ({
    showInitialHowToPlayPokerModal: (value:boolean) => {
      if (self.showInitialHowToPlayPokerModal !== value) {
        self.showInitialHowToPlayPokerModal = value
      }
    }
  }))
