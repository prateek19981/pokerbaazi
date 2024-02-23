import { flow, types } from 'mobx-state-tree'

import { DIALOG_STATE, SNACKBAR_STATUS } from '@constants'
import { Api, ERROR_CODES } from '@services'
import { cooldownDaysCalculator, DATE_FORMAT, formatDate } from '@utils'

import { withRootStore } from '../../extensions/with-root-store'
import { withEnvironment } from '../../extensions/with-environment'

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
    daysForCooldown: 7,
    isCoolDown: false,
    isLoading: false,
  }))
  .actions((self) => ({
    onCancelClick: () => {
      const { value = '', label = '' } = self.defaultOption
      self.selectedOption = { label, value }
    },
  }))
  .actions((self) => ({
    updateOFCLimitData: (pokerStoreData) => {
      const { defaultOption, options, updatedDate } = pokerStoreData
      const selectedOption =
        defaultOption && +defaultOption > 0 ? options.find((item) => +item.value === +defaultOption) : { label: '', value: '' }
      self.defaultOption = selectedOption
      self.selectedOption = selectedOption
      self.ofcLimitOptionList = options
      self.updatedDate = updatedDate
    },

    getFilteredOptionsList: (isKYCApproved: boolean) => {
      const defaultIndex =
        self.ofcLimitOptionList.findIndex((element) => element.value === self.defaultOption?.value) || self.ofcLimitOptionList.length
      return self.ofcLimitOptionList.filter(({ label, value }, index) => {
        return isKYCApproved || (!isKYCApproved && index <= defaultIndex)
      })
    },

    updateSelectedOption: (screenId: string, value) => {
      self.isCoolDown = false
      const selectedOptionIndex = self.ofcLimitOptionList.findIndex((element) => element.value === value.value)
      const defaultOptionIndex = self.ofcLimitOptionList.findIndex((element) => element.value === self.defaultOption.value)
      self.isIncreasedLimit = selectedOptionIndex > defaultOptionIndex
      const isUserInCooldown = cooldownDaysCalculator(self.updatedDate) < self.daysForCooldown
      if (defaultOptionIndex !== -1 && selectedOptionIndex !== -1 && self.isIncreasedLimit && isUserInCooldown) {
        self.isCoolDown = true
      }
      self.selectedOption = value
    },

    postOFCLimitData: flow(function* (screenId: string, depositLevel: string) {
      if (self.isCoolDown && depositLevel === 'CAT_C') {
        self.onCancelClick()
        const coolDownDays = self.daysForCooldown + 7 - cooldownDaysCalculator(self.updatedDate)
        self.rootStore.ToasterStore.showDialog({
          id: screenId,
          status: DIALOG_STATE.FAILURE,
          header: 'accountApi.coolDownPeriodHeader',
          message: 'accountApi.coolDownPeriodMessage',
          dynamicValues: { message: { COOLDOWN_TIME: `${coolDownDays} day${coolDownDays > 1 ? 's' : ''}` } },
        })
        return
      }
      const updatedSelectedValue = { ofc_table_limit: self.selectedOption.value }
      self.isLoading = true
      try {
        yield Api.putResponsibleGamingData(updatedSelectedValue)
        self.env.lobbyConnector.updateResponsibleGamingData()
        self.env.lobbyConnectorOFC.updateResponsibleGamingData()
        self.isLoading = false
        self.defaultOption = { ...self.selectedOption }
        if (self.isIncreasedLimit) {
          self.updatedDate = formatDate(null, DATE_FORMAT.YYYY_MM_DD_HH_mm_ss)
        }
        const snackbarMessage = self.isIncreasedLimit
          ? 'accountApi.postOfcLimitIncreasedSuccess'
          : 'accountApi.postOfcLimitDecreasedSuccess'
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
  }))
