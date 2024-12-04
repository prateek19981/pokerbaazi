import { detach, types } from 'mobx-state-tree'

import { Logger } from '@services'

import { withEnvironment } from '../extensions/with-environment'
import { TTourneyDetailsType } from '../home-tourney/tourney-details'
import { TourneyDetailsV2Model, TTourneyDetailsV2Type } from './tourney-details'

export interface ICreateTourneyNGE {
  serverUrl: string
  lobbyName: string
}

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

    createTourney: (screenId: string, newTourney: ICreateTourneyNGE): TTourneyDetailsV2Type => {
      Logger.info(`HomeTourneyDetailsV2Model::createTourney - screenId: ${screenId}, newTourney: ${JSON.stringify(newTourney)}`)
      const { serverUrl, lobbyName } = newTourney
      const newServerUrl = serverUrl?.split(';')[0]
      const existingTourney = self.tourneys.find((tourney) => tourney.roomName === lobbyName && tourney.serverUrl === newServerUrl)
      if (existingTourney) {
        Logger.info(`HomeTourneyDetailsV2Model::createTourney - existingTourney, newServerUrl: ${newServerUrl}, screenId: ${screenId}`)
        if (!existingTourney.screenIds.includes(screenId)) {
          Logger.info(`HomeTourneyDetailsV2Model::createTourney - new screen added, newServerUrl: ${newServerUrl}, screenId: ${screenId}`)
          existingTourney.screenIds.push(screenId)
        }
        return existingTourney
      } else {
        Logger.info(`HomeTourneyDetailsV2Model::createTourney - new tourney, newServerUrl: ${newServerUrl}, screenId: ${screenId}`)
        const tourney = TourneyDetailsV2Model.create({
          serverUrl: String(newServerUrl),
          screenIds: [String(screenId)],
          roomName: String(lobbyName)
        })
        self.tourneys.push(tourney)
        return tourney
      }
    },

    removeTourney: (tourneyToRemove: TourneyType, screenId: string): void => {
      const serverUrl = tourneyToRemove.serverUrl?.split(';')[0]
      Logger.info(`HomeTourneyDetailsV2Model::removeTourney - serverUrl: ${serverUrl}, lobbyName: ${tourneyToRemove.lobbyName} screenId: ${screenId}`)
      const tourney = self.tourneys.find((tourneyItem) => tourneyItem.roomName === tourneyToRemove.lobbyName && tourneyItem.serverUrl === serverUrl)
      if (tourney) {
        tourney.screenIds.remove(screenId)
        Logger.info(`HomeTourneyDetailsV2Model::removeTourney - Removed screenId, serverUrl: ${serverUrl}, lobbyName: ${tourneyToRemove.lobbyName}, screenId: ${screenId}`)
        if (!tourney.screenIds.length) {
          detach(tourney)
          Logger.info(`HomeTourneyDetailsV2Model::removeTourney - Removed tourney, serverUrl: ${serverUrl}, lobbyName: ${tourneyToRemove.lobbyName}, screenId: ${screenId}`)
        }
      }
    },

    removeAllTourneys: (): void => {
      Logger.info('HomeTourneyDetailsV2Model::removeAllTourneys')
      self.tourneys.forEach((tourney) => detach(tourney))
    },

    setShowStatusSatelliteNudge: (value: boolean): void => {
      Logger.info(`HomeTourneyDetailsV2Model::setShowStatusSatelliteNudge - value: ${value}`)
      self.showSatelliteNudge = value
    }
  }))

export type TourneyDetailsType = TTourneyDetailsV2Type | TTourneyDetailsType
export type { TTourneyDetailsV2Type }
