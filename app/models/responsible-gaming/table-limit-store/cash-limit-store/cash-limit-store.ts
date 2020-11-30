import { types, getRoot, getParent, flow } from 'mobx-state-tree'

import { Api } from '../../../../services/account-api/network/api'
import { TableLimitStoreType } from '../index'
import { cooldownDaysCalculator } from '../../../../services/account-api/utils'
import { SnackbarModel, SnackbarStatusEnum, DialogStateEnum, DialogModel } from '../../../constants'

const transKey = 'message.responsibleGaming.cashLimit'

const options = types.model('options', {
  label: types.string,
  value: types.string,
})

const CashLimitStore = types
  .model('CashLimitStore', {
    cashLimitOptionList: types.array(options),
    defaultOption: options,
    selectedOption: options,
    updatedDate: types.string,
    snackbars: types.map(SnackbarModel),
    dialogs: types.map(DialogModel),
  })
  .volatile(() => ({
    daysForCooldown: 7,
    isLoading: false,
  })).views(self => ({
    get isCooldownPeriod() {
      return cooldownDaysCalculator(self.updatedDate) < self.daysForCooldown
    }
  }))
  .actions((self) => {
    const showDialog = (screenId: string, status: string, header?: string, message?: string) => {
      self.dialogs.put({ id: screenId, status, header, message })
    }

    const hideDialog = (screenId: string) => {
      self.dialogs.delete(screenId)
    }

    const updateCashLimitData = (pokerStoreData) => {
      const { defaultOption, options, updatedDate } = pokerStoreData
      const isOptionSelected = defaultOption.length > 0
      const selectedOption = isOptionSelected
        ? options.find((item) => item.value === defaultOption)
        : { label: '', value: '' }
      self.defaultOption = selectedOption
      self.selectedOption = selectedOption
      self.cashLimitOptionList = options
      self.updatedDate = updatedDate
    }

    const updateSelectedOption = (screenId: string, value) => {
      const selectedOptionIndex = self.cashLimitOptionList.findIndex(
        (element) => element.value === self.defaultOption.value,
      )
      const isNextValueSelected =
        self.cashLimitOptionList[selectedOptionIndex + 1].value === value.value
      const isUserInCooldown =
        cooldownDaysCalculator(self.updatedDate) < self.daysForCooldown
      if (selectedOptionIndex !== -1 && isNextValueSelected && isUserInCooldown) {
        // showDialog(screenId, DIALOG_STATE.FAILURE)
      } else {
        self.selectedOption = value
      }
    }

    const onCancelClick = () => {
      const { value = '', label = '' } = self.defaultOption
      self.selectedOption = { label, value }
    }

    const postCashLimitData = flow(function* (screenId: string) {
      const updatedSelectedValue = {
        'cash_table_limit': self.selectedOption.value,
      }
      self.isLoading = true
      self.snackbars.put({ id: screenId, status: SnackbarStatusEnum.PENDING, error: '' })
      try {
        const { msg } = yield Api.putResponsibleGamingData(updatedSelectedValue)
        const { response } = msg
        const { data } = response
        const { update_status: status } = data
        self.isLoading = false
        self.snackbars.put({ id: screenId, status: SnackbarStatusEnum.DONE, error: '' })
        // showDialog(screenId, status)
        // rootStore.responsibleGamingStore.tableLimitStore.getTableLimitData()
      } catch (error) {
        self.isLoading = false
        self.snackbars.put({ id: screenId, status: SnackbarStatusEnum.ERROR, error: 'accountApi.postCashLimitDataFailed' })
        // showDialog(screenId, DIALOG_STATE.FAILURE)
        yield getParent<TableLimitStoreType>(self).getTableLimitData(screenId)
      }
    })

    const clearRequests = () => {
      self.snackbars.clear()
    }

    const removeRequest = (id: string) => {
      self.snackbars.delete(id)
    }

    return {
      updateCashLimitData,
      updateSelectedOption,
      onCancelClick,
      postCashLimitData,
      showDialog,
      hideDialog,
      clearRequests,
      removeRequest
    }
  })

export default CashLimitStore
