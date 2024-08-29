import { flow, types } from 'mobx-state-tree'

import { Api, Logger, ERROR_CODES } from '@services'
import { cooldownDaysCalculator, DATE_FORMAT, formatDate } from '@utils'
import { DIALOG_STATE, SNACKBAR_STATUS } from '@constants'

import { withRootStore } from '../../extensions/with-root-store'
import { withEnvironment } from '../../extensions/with-environment'

const cashLimitActions = (self) => ({
  onCancelClick: () => {
    const { value = '', label = '' } = self.defaultOption
    self.selectedOption = { label, value }
  },

  updateCashLimitData: (pokerStoreData) => {
    const { defaultOption, options, updatedDate } = pokerStoreData
    const selectedOption = defaultOption && +defaultOption > 0 && options.find((item) => +item.value === +defaultOption)
    self.defaultOption = selectedOption || { value: '', label: '' }
    self.selectedOption = selectedOption || { value: '', label: '' }
    self.cashLimitOptionList = options
    self.updatedDate = updatedDate
  },

  getFilteredOptionsList: (isKYCApproved: boolean) => {
    const defaultIndex = self.cashLimitOptionList.findIndex((element) => element.value === self.defaultOption.value)
    return self.cashLimitOptionList.filter(({ label, value }, index) => isKYCApproved || (!isKYCApproved && index <= defaultIndex)
    )
  },

  updateSelectedOption: (screenId: string, value) => {
    self.isCoolDown = false
    const selectedOptionIndex = self.cashLimitOptionList.findIndex((element) => element.value === value.value)
    const defaultIndex = self.cashLimitOptionList.findIndex((element) => element.value === self.defaultOption.value)
    self.isIncreasedLimit = selectedOptionIndex > defaultIndex
    const isUserInCooldown = cooldownDaysCalculator(self.updatedDate) < self.daysForCooldown
    if (defaultIndex !== -1 && selectedOptionIndex !== -1 && self.isIncreasedLimit && isUserInCooldown) {
      self.isCoolDown = true
    }
    self.selectedOption = value
  },
  updateDaysForCooldown: (daysForCooldown: number) => {
    self.daysForCooldown = daysForCooldown
  },

  postCashLimitData: flow(function* (screenId: string, depositLevel: string) {
    if (self.isCoolDown) {
      const coolDownDays = self.daysForCooldown - cooldownDaysCalculator(self.updatedDate)
      self.onCancelClick()
      self.rootStore.ToasterStore.showDialog({
        id: screenId,
        status: DIALOG_STATE.FAILURE,
        header: 'accountApi.coolDownPeriodHeader',
        message: 'accountApi.coolDownPeriodMessage',
        dynamicValues: { message: { COOLDOWN_TIME: `${coolDownDays} day${coolDownDays > 1 ? 's' : ''}` } },
      })
      return
    }
    const updatedSelectedValue = {
      cash_table_limit: self.selectedOption.value,
    }
    self.isLoading = true
    try {
      yield Api.putResponsibleGamingData(updatedSelectedValue)
      self.env.lobbyConnector.updateResponsibleGamingData()
      self.env.lobbyConnectorOFC.updateResponsibleGamingData()
      self.isLoading = false
      Logger.log('self.selectedOption', self.selectedOption)
      self.defaultOption = { ...self.selectedOption }
      if (self.isIncreasedLimit) {
        self.updatedDate = formatDate(null, DATE_FORMAT.YYYY_MM_DD_HH_mm_ss)
      }
      const snackbarMessage = self.isIncreasedLimit
        ? 'accountApi.postCashLimitIncreasedSuccess'
        : 'accountApi.postCashLimitDecreasedSuccess'
      self.rootStore.ToasterStore.showSnackbar({ id: screenId, status: SNACKBAR_STATUS.SUCCESS, error: snackbarMessage })
    } catch (error) {
      if (error.code === ERROR_CODES.POKER_DEPOSIT_LIMIT_COOLDOWN) {
        self.rootStore.ToasterStore.showDialog({
          id: screenId,
          status: DIALOG_STATE.FAILURE,
          header: 'accountApi.coolDownPeriodHeader',
          message: 'accountApi.pendingRequestToIncreaseDepositLimit',
        })
      } else {
        self.rootStore.onApiError({ error, defaultError: 'putResponsibleGamingDataFailed', sentryLogText: 'putResponsibleGamingData' })
      }
      self.isLoading = false
      yield self.rootStore.ResponsibleGamingStore.TableLimitStore.getTableLimitData()
    }
  }),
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
    daysForCooldown: 7,
    isCoolDown: false,
    isLoading: false,
  }))
  .actions(cashLimitActions)
