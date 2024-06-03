import { detach, types } from 'mobx-state-tree'
import { withEnvironment } from '../extensions/with-environment'
import { TourneyDetailsModel } from '../home-tourney/tourney-details'
import { TourneyType } from '@constants'

export const HomeTourneyDetailsModel = types
  .model('MainTourneyDetails')
  .extend(withEnvironment)
  .volatile(() => ({
    showSatelliteNudge: true,
  }))
  .props({
    tourneys: types.array(TourneyDetailsModel),
  })
  .actions((self) => ({
    createTourney: (screenId: string, newTourney: TourneyType) => {
      const { tourneyId, serverId, serverUrl } = newTourney
      const existingTourney = self.tourneys.find((tourney) => tourney.tourneyId === Number(tourneyId))
      if (existingTourney) {
        if (!existingTourney.screenIds.includes(screenId)) {
          existingTourney.screenIds.push(screenId)
        }
        return existingTourney
      } else {
        const tourney = TourneyDetailsModel.create({
          tourneyId: Number(tourneyId),
          serverId: Number(serverId),
          serverUrl: String(serverUrl),
          screenIds: [String(screenId)]
        })
        self.tourneys.push(tourney)
        return tourney
      }
    },
    removeTourney: (oldTourney: TourneyType, screenId: string) => {
      const tourney = self.tourneys.find((tourney) => tourney.tourneyId === oldTourney.tourneyId)
      if (tourney) {
        tourney.screenIds.remove(screenId)
        if (!tourney.screenIds.length) {
          detach(tourney)
        }
      }
    },
    setShowStatusSatelliteNudge: (value: boolean) => {
      self.showSatelliteNudge = value
    }

  }))
