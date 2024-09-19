import { flow, ModelActions, types } from 'mobx-state-tree'

import { otpErrorMappingRg } from '@constants'
import { Api, Logger } from '@services'

import { withEnvironment } from '../../extensions/with-environment'
import { withRootStore } from '../../extensions/with-root-store'

const cashLimitActions = (self): ModelActions => ({
  onCancelClick: (): void => {
    const { value = '', label = '' } = self.defaultOption
    self.selectedOption = { label, value }
  },

  updateCashLimitData: (pokerStoreData): void => {
    if (pokerStoreData) {
      const { defaultOption, options, updatedDate, cooldownDate, playerCategory } = pokerStoreData
      const selectedOption = defaultOption && +defaultOption > 0 && options.find((item) => +item.value === +defaultOption)
      self.defaultOption = selectedOption || { value: '', label: '' }
      self.selectedOption = selectedOption || { value: '', label: '' }
      self.cashLimitOptionList = options
      self.updatedDate = updatedDate
      self.cooldownDate = cooldownDate
      self.playerCategory = playerCategory
    }
  },

  resetCashLimitData: (): void => {
    self.defaultOption = { value: '', label: '' }
    self.selectedOption = { value: '', label: '' }
    self.cashLimitOptionList = []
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

  postCashLimitData: flow(function* (screenId: string, otp: string) {
    try {
      const payload = {
        cash_table_limit: self.selectedOption.value,
        otp
      }
      self.isLoading = true
      yield Api.postResponsibleGamingData(payload)
      self.env.lobbyConnector?.updateResponsibleGamingData?.()
      const sfsConnector = yield self.rootStore.AuthStore.joinMainLobby()
      sfsConnector?.userDataRefresh?.()
      self.isLoading = false
      Logger.log('self.selectedOption', self.selectedOption)
      self.rootStore.ResponsibleGamingStore.TableLimitStore.getCashGameLimitData()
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
export const CashLimitModel = types
  .model('CashLimitStore')
  .extend(withRootStore)
  .extend(withEnvironment)
  .volatile(() => ({
    cashLimitOptionList: [],
    defaultOption: { value: '', label: '' },
    selectedOption: { value: '', label: '' },
    updatedDate: '',
    isIncreasedLimit: false,
    isCoolDown: false,
    isLoading: false,
    cooldownDate: '',
    playerCategory: ''
  }))
  .actions(cashLimitActions)
  .views((self) => ({
    get isUserInCooldown(): boolean {
      if (self.cooldownDate && self.updatedDate) {
        const cooldownTimeRemaining = new Date(self.cooldownDate).getTime() - new Date().getTime()
        return cooldownTimeRemaining > 0
      }
      return false
    }
  }))
