import { detach, types } from 'mobx-state-tree'
import { withEnvironment } from '../extensions/with-environment'
import { TourneyDetailsV2Model } from '../home-tourney-v2/tourney-details'
import { Logger } from '@services'

export const HomeTourneyDetailsV2Model = types
  .model('MainTourneyDetailsV2')
  .extend(withEnvironment)
  .volatile(() => ({
    showSatelliteNudge: true
  }))
  .props({
    tourneys: types.array(TourneyDetailsV2Model)
  })
  .actions((self) => ({
    createTourney: (screenId: string, newTourney: TourneyType) => {
      const { serverUrl, lobbyName } = newTourney
      const newServerUrl = serverUrl?.split(';')[0]
      const existingTourney = self.tourneys.find((tourney) => tourney.roomName === lobbyName && tourney.serverUrl === newServerUrl)
      if (existingTourney) {
        Logger.info('HomeTourneyDetailsV2Model:: createTourney - existingTourney - ', newServerUrl, screenId)
        if (!existingTourney.screenIds.includes(screenId)) {
          Logger.info('HomeTourneyDetailsV2Model:: createTourney - new screenId - ', newServerUrl, screenId)
          existingTourney.screenIds.push(screenId)
        }
        return existingTourney
      } else {
        Logger.info('HomeTourneyDetailsV2Model:: createTourney - new tourney - ', newServerUrl, screenId)
        const tourney = TourneyDetailsV2Model.create({
          serverUrl: String(newServerUrl),
          screenIds: [String(screenId)],
          roomName: String(lobbyName)
        })
        self.tourneys.push(tourney)
        return tourney
      }
    },
    findTourney: (tourneyName: number) => {
      const existingTourney = self.tourneys.find((tourney) => tourney.tournamentName === String(tourneyName))
      if (existingTourney) {
        return existingTourney
      } else {
        return -1
      }
    },
    removeTourney: (oldTourney: TourneyType, screenId: string) => {
      const newServerUrl = oldTourney.serverUrl?.split(';')[0]
      Logger.info('HomeTourneyDetailsV2Model:: removeTourney', newServerUrl, oldTourney.lobbyName, screenId)
      const tourney = self.tourneys.find((tourney) => tourney.roomName === oldTourney.lobbyName && tourney.serverUrl === newServerUrl)
      if (tourney && !tourney.isUserRegistered) {
        tourney.screenIds.remove(screenId)
        if (!tourney.screenIds.length) {
          detach(tourney)
          self.tourneys = self.tourneys.filter((tourney) => tourney.roomName !== oldTourney.lobbyName)
          Logger.info('HomeTourneyDetailsV2Model:: removeTourney from list', newServerUrl, oldTourney.lobbyName, screenId)
        }
      }
    },
    removeAllTourneys: () => {
      self.tourneys.forEach((tourney) => {
        detach(tourney)
      })
      self.tourneys = []
    },
    setShowStatusSatelliteNudge: (value: boolean) => {
      self.showSatelliteNudge = value
    }

  }))
