import { flow, ModelActions, types } from 'mobx-state-tree'

import { otpErrorMappingRg } from '@constants'
import { Api } from '@services'

import { withEnvironment } from '../../extensions/with-environment'
import { withRootStore } from '../../extensions/with-root-store'
const callbackAction = (self): ModelActions => ({
  updateOFCLimitData: (pokerStoreData): void => {
    if (pokerStoreData) {
      const { defaultOption, options, updatedDate, cooldownDate, playerCategory } = pokerStoreData
      const selectedOption =
        defaultOption && +defaultOption > 0 ? options.find((item) => +item.value === +defaultOption) : { label: '', value: '' }
      self.defaultOption = selectedOption
      self.selectedOption = selectedOption
      self.ofcLimitOptionList = options
      self.updatedDate = updatedDate
      self.cooldownDate = cooldownDate
      self.playerCategory = playerCategory
    }
  },

  resetOfcLimitData: (): void => {
    self.defaultOption = { value: '', label: '' }
    self.selectedOption = { value: '', label: '' }
    self.ofcLimitOptionList = []
    self.updatedDate = ''
    self.cooldownDate = ''
    self.playerCategory = ''
  },

  updateCooldownDate: (cooldownDate: string): void => {
    self.cooldownDate = cooldownDate
  },

  updateSelectedOption: (screenId: string, value): void => {
    self.selectedOption = value
  },

  postOFCLimitData: flow(function *(screenId: string, otp: string) {
    const payload = { ofc_table_limit: self.selectedOption.value, otp }
    self.isLoading = true
    try {
      yield Api.postResponsibleGamingData(payload)
      self.env.lobbyConnectorOFC?.updateResponsibleGamingData?.()
      self.isLoading = false
      yield self.rootStore.ResponsibleGamingStore.TableLimitStore.getOfcGameLimitData()
      return { error: false }
    } catch (error) {
      self.isLoading = false
      if (error?.code && Object.keys(otpErrorMappingRg).includes(error.code)) {
        return { error: true, errorMessage: otpErrorMappingRg[error.code] }
      } else {
        self.rootStore.onApiError({ error, defaultError: 'putResponsibleGamingDataFailed', sentryLogText: 'putResponsibleGamingData' })
        return { error: true }
      }
    }
  })
})
export const OFCLimitModel = types
  .model('OFCLimitStore')
  .extend(withRootStore)
  .extend(withEnvironment)
  .volatile(() => ({
    ofcLimitOptionList: [],
    defaultOption: { value: '', label: '' },
    selectedOption: { value: '', label: '' },
    updatedDate: '',
    isIncreasedLimit: false,
    isCoolDown: false,
    isLoading: false,
    cooldownDate: '',
    playerCategory: ''
  }))
  .actions((self) => ({
    onCancelClick: (): void => {
      const { value = '', label = '' } = self.defaultOption
      self.selectedOption = { label, value }
    }
  }))
  .actions(callbackAction)
  .views((self) => ({
    get isUserInCooldown(): boolean {
      if (self.cooldownDate && self.updatedDate) {
        const cooldownTimeRemaining = new Date(self.cooldownDate).getTime() - new Date().getTime()
        return cooldownTimeRemaining > 0
      }
      return false
    }
  }))
