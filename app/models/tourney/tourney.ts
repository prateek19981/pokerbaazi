import { getParent, Instance, types } from 'mobx-state-tree'
import { RootStore } from '..'
import { TourneyListModel } from './tourney-list/list'

export const TourneyModel = types
  .model('Tourney')
  .props({
    tourney: types.optional(TourneyListModel, {}),
    // tables: types.optional(TourneyTableListModel, {}),
  })
  .views(self => ({
    get lobbyConnector() {
      return getParent<RootStore>(self).lobbyConnector
    },
  }))

export interface Tourney extends Instance<typeof TourneyModel> {
  lobbyConnector
}
