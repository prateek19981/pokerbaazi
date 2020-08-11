import { getParent, Instance, types } from 'mobx-state-tree'
import { RootStore } from '..'
import { TourneyListModel } from './tourney-list/list'
import {
  defaultMainTourneyDetailsModelValues,
  MainTourneyDetailsModel,
} from './tourney-details/tourney-details'

export const TourneysModel = types
  .model('Tourneys')
  .props({
    tourney: types.optional(TourneyListModel, {}),
    MainTourneyDetails: types.optional(MainTourneyDetailsModel, defaultMainTourneyDetailsModelValues),
  })
  .views(self => ({
    get lobbyConnector() {
      return getParent<RootStore>(self).lobbyConnector
    },
  }))

export interface Tourneys extends Instance<typeof TourneysModel> {
  lobbyConnector
}
