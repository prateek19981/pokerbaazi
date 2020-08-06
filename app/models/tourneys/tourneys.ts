import { getParent, Instance, types } from 'mobx-state-tree'
import { RootStore } from '..'
import { TourneyListModel } from './tourney-list/list'
import {
  defaultTourneyDetailsModelValues,
  TourneyDetailsModel,
} from './tourney-details/tourney-details'

export const TourneysModel = types
  .model('Tourneys')
  .props({
    tourney: types.optional(TourneyListModel, {}),
    tourneyDetails: types.optional(TourneyDetailsModel, defaultTourneyDetailsModelValues),
  })
  .views(self => ({
    get lobbyConnector() {
      return getParent<RootStore>(self).lobbyConnector
    },
  }))

export interface Tourneys extends Instance<typeof TourneysModel> {
  lobbyConnector
}
