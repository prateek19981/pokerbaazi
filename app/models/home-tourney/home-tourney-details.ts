import { detach, types } from 'mobx-state-tree'
import { withEnvironment } from '../extensions/with-environment'
import { TourneyDetailsModel } from '../home-tourney/tourney-details'

export const HomeTourneyDetailsModel = types
  .model('MainTourneyDetails')
  .extend(withEnvironment)
  .volatile(() => ({
    showSatelliteNudge: true,
  }))
  .props({
    tourneys: types.array(TourneyDetailsModel)
  })
  .actions(self => ({
    createTourney: (screenId, newTourney) => {
      const { tourneyId, serverId, serverUrl } = newTourney
      const existingTourney = self.tourneys.find((tourney) => {
        return tourney.tourneyId === tourneyId
      })
      if (existingTourney) {
        if (!existingTourney.screenIds.includes(screenId)) {
          existingTourney.screenIds.push(screenId)
        }
        return existingTourney
      } else {
        const tourney = TourneyDetailsModel.create({ tourneyId, serverId, serverUrl, screenIds: [screenId] })
        self.tourneys.push(tourney)
        return tourney
      }
    },
    removeTourney: (tourneyId, screenId) => {
      const tourney = self.tourneys.find((tourney) => {
        return tourney.tourneyId === tourneyId
      })
      tourney.screenIds.remove(screenId)
      if (!tourney.screenIds.length) {
        detach(tourney)
      }
    },
    setShowStatusSatelliteNudge: (value: boolean) => {
      self.showSatelliteNudge = value
    },
  }))
