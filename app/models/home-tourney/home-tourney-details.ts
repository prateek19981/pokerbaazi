import { detach, types } from 'mobx-state-tree'
import { withEnvironment } from '../extensions/with-environment'
import { TourneyDetailsModel, TTourneyDetailsType } from './tourney-details'

export const HomeTourneyDetailsModel = types
  .model('MainTourneyDetails')
  .extend(withEnvironment)
  .volatile(() => ({
    showSatelliteNudge: true
  }))
  .props({
    tourneys: types.array(TourneyDetailsModel)
  })
  .actions((self) => ({
    createTourney: (screenId: string, newTourney: TourneyType): TTourneyDetailsType => {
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
    removeTourney: (oldTourney: TourneyType, screenId: string): void => {
      const tourneyToRemove = self.tourneys.find((selfTourney) => selfTourney.tourneyId === oldTourney.tourneyId)
      if (tourneyToRemove) {
        tourneyToRemove.screenIds.remove(screenId)
        if (!tourneyToRemove.screenIds.length) {
          detach(tourneyToRemove)
        }
      }
    },
    setShowStatusSatelliteNudge: (value: boolean): void => {
      self.showSatelliteNudge = value
    }

  }))
