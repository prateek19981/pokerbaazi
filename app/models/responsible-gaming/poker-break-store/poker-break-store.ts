import { flow, ModelActions, types } from 'mobx-state-tree'

import { Api } from '@services'
import { Environment } from '../../environment.ts'

import { withRootStore } from '../../extensions/with-root-store'
import { otpErrorMappingRg } from '@constants'
import { POKER_BREAK_DEFAULT_OPTION } from '@constants'
import { Device } from '@utils'

const pokerBreakActions = (self): ModelActions => ({
  updatePokerBreakData: (pokerStoreData): void => {
    if (Device.isIOS && pokerStoreData) {
      self.pokerBreakOptionList = [POKER_BREAK_DEFAULT_OPTION, ...pokerStoreData]
    } else {
      self.pokerBreakOptionList = pokerStoreData
    }
  },
  updateIsLoading: (value): void => {
    self.isLoading = value
  },

  updateSelectedOption: (value): void => {
    self.selectedOption = value
  },

  updateSelfExclusionDate: (date): void => {
    self.selfExclusionDate = date
  },

  updateShowInfoModal: (state: boolean): void => {
    self.showInfoModal = state
  },

  setRgStatus: (state: boolean, expiringOn: string): void => {
    self.isPokerBreakActive = state
    self.pokerBreakEndTime = expiringOn
  },
  getFireStoreData: (): void => {
    const userFirestoreData = self.rootStore.AppStateStore.fsUserData
    const rgData = userFirestoreData?.poker_break
    if (rgData) self.setRgStatus(rgData.status.toLowerCase() === 'active', rgData.end_date)
    else self.setRgStatus(false, '')
  },
  getPokerBreakData: flow(function* () {
    try {
      const response = yield Api.getResponsibleGamingData({ info_of: 'poker_break' })
      const { msg } = response
      const { options, revertAllowedAfter, status, updatedDate, expiringOn, pokerBreakCount } = msg.pokerBreak
      self.updatePokerBreakData(options)
      self.revertAllowedAfter = revertAllowedAfter
      self.pokerBreakCount = pokerBreakCount
      self.isPokerBreakActive = status === 'active'
      self.updatedDate = updatedDate
      self.pokerBreakEndTime = expiringOn
    } catch (error) {
      self.rootStore.onApiError({ error, defaultError: 'getPokerBreakDataFailed', sentryLogText: 'getPokerBreakData' })
    }
  }),

  postPokerBreakData: flow(function* (customDate: string, otp: number, isPokerBreak: boolean) {
    const payload = {
      otp,
      ...(isPokerBreak ? { poker_break_revert: true } : { poker_break: self.selectedOption.value }),
      ...(self.selectedOption.value === 'custom' ? { custom_date: customDate } : null)
    }

    try {
      yield Api.postResponsibleGamingData(payload)
      Environment.lobbyConnectorOFC?.updateResponsibleGamingData?.()
      Environment.lobbyConnector?.updateResponsibleGamingData?.()
      const sfsConnector = yield self.rootStore.AuthStore.joinMainLobby()
      sfsConnector?.userDataRefresh?.()
      // fetching updated data
      yield self.getPokerBreakData()
      self.updateSelectedOption(POKER_BREAK_DEFAULT_OPTION)
      return { error: false }
    } catch (error: unknown) {
      const errorObj = error as { code?: string }
      if (errorObj?.code && Object.keys(otpErrorMappingRg).includes(errorObj.code)) {
        return { error: true, errorMessage: otpErrorMappingRg[errorObj.code] }
      } else {
        self.rootStore.onApiError({ error, defaultError: 'putResponsibleGamingDataFailed', sentryLogText: 'putResponsibleGamingData' })
        return { error: true }
      }
    }
  }),

  fetchRegisteredTournaments: flow(function* (pokerBreak: string, customDate?: string) {
    try {
      const payload = {
        poker_break: pokerBreak,
        ...(customDate && { custom_date: customDate })
      }

      const response = yield Api.getRegisteredTournamentList(payload)
      const { msg } = response
      const { tourList } = msg
      const tournaments = (tourList || []).map((tournament) => ({
        ...tournament
      }))

      self.registeredTournaments = tournaments
      return { success: true, tournaments }
    } catch (error) {
      self.rootStore.onApiError({ error, defaultError: 'fetchRegisteredTournamentsFailed', sentryLogText: 'fetchRegisteredTournaments' })
      return { success: false, error }
    }
  }),

  clearRegisteredTournaments: (): void => {
    self.registeredTournaments = []
  }
})

export const PokerBreakModel = types
  .model('PokerBreakStore')
  .extend(withRootStore)
  .actions(pokerBreakActions)
  .volatile(() => ({
    pokerBreakOptionList: [],
    selectedOption: { label: '', value: '' },
    revertAllowedAfter: '',
    pokerBreakCount: 0,
    isPokerBreakActive: false,
    pokerBreakEndTime: '',
    updatedDate: '',
    selfExclusionDate: '',
    isPokerBreakRequestInProgress: null,
    showInfoModal: false,
    isLoading: false,
    registeredTournaments: []
  }))
  .views((self) => ({
    get isRevertEnabled(): boolean {
      const revertDateObject = new Date(self.revertAllowedAfter)
      const currentDateObject = new Date()
      return revertDateObject.getTime() < currentDateObject.getTime()
    },
    get pokerBreakStatus(): boolean {
      return self.isPokerBreakActive && new Date().getTime() < new Date(self.pokerBreakEndTime).getTime()
    }
  }))
