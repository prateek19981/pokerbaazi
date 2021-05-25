import { flow, getParent, types } from 'mobx-state-tree'

import { Api } from '../../../../services/account-api/network/api'
import { TableLimitStoreType } from '../index'
import { cooldownDaysCalculator } from '../../../../services/account-api/utils'
import { DialogStateEnum, SnackbarStatusEnum } from '../../../constants'
import { Sentry } from '@services'
import moment from 'moment'
import { withRootStore } from '../../../extensions/with-root-store'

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
  })
  .extend(withRootStore)
  .volatile(() => ({
    isIncreaesedLimit: false,
    daysForCooldown: 7,
    isCoolDown: false,
    isLoading: false,
  })).actions((self) => {
    const showDialog = (screenId: string, status: DialogStateEnum, header?: string, message?: string, dynamicValues = {}) => {
      self.rootStore.ToasterStore.showDialog({ id: screenId, status, header, message }, dynamicValues)
    }

    const updateCashLimitData = (pokerStoreData) => {
      const { defaultOption, options, updatedDate } = pokerStoreData
      const selectedOption = (defaultOption && +defaultOption > 0)
        ? options.find((item) => +item.value === +defaultOption)
        : { label: '', value: '' }
      self.defaultOption = selectedOption
      self.selectedOption = selectedOption
      self.cashLimitOptionList = options
      self.updatedDate = updatedDate
    }

    const getFilteredOptionsList = (isKYCApproved: boolean) => {
      const defaultIndex = self.cashLimitOptionList.findIndex((element) => element.value === self.defaultOption.value)
      return self.cashLimitOptionList.filter(({ label, value }, index) => {
        return isKYCApproved || (!isKYCApproved && index <= defaultIndex)
      })
    }

    const updateSelectedOption = (screenId: string, value) => {
      self.isCoolDown = false
      const selectedOptionIndex = self.cashLimitOptionList.findIndex((element) => element.value === value.value)
      const defaultIndex = self.cashLimitOptionList.findIndex((element) => element.value === self.defaultOption.value)
      self.isIncreaesedLimit = selectedOptionIndex > defaultIndex
      const isUserInCooldown = cooldownDaysCalculator(self.updatedDate) < self.daysForCooldown
      if (defaultIndex !== -1 && selectedOptionIndex !== -1 && self.isIncreaesedLimit && isUserInCooldown) {
        self.isCoolDown = true
      }
      self.selectedOption = value
    }

    const onCancelClick = () => {
      const { value = '', label = '' } = self.defaultOption
      self.selectedOption = { label, value }
    }

    const postCashLimitData = flow(function* (screenId: string) {
      if (self.isCoolDown) {
        const coolDownDays = self.daysForCooldown - cooldownDaysCalculator(self.updatedDate)
        onCancelClick()
        showDialog(
          screenId,
          DialogStateEnum.FAILURE,
          'accountApi.coolDownPeriodHeader',
          'accountApi.coolDownPeriodMessage',
          { message: { 'COOLDOWN_TIME': `${coolDownDays} day${coolDownDays > 1 ? 's' : ''}` } }
        )
        return
      }
      const updatedSelectedValue = {
        'cash_table_limit': self.selectedOption.value,
      }
      self.isLoading = true
      self.rootStore.ToasterStore.showSnackbar({ id: screenId, status: SnackbarStatusEnum.PENDING, error: '' })
      try {
        const { msg } = yield Api.putResponsibleGamingData(updatedSelectedValue)
        const { response } = msg
        const { data } = response
        const { update_status: status } = data
        self.isLoading = false
        self.defaultOption = { ...self.selectedOption }
        if (self.isIncreaesedLimit) {
          self.updatedDate = moment().format('YYYY-MM-DD H:mm:SS')
        }
        const snackbarMessage = self.isIncreaesedLimit ? "accountApi.postCashLimitIncreasedSuccess" : "accountApi.postCashLimitDecreasedSuccess"
        self.rootStore.ToasterStore.showSnackbar({ id: screenId, status: SnackbarStatusEnum.SUCCESS, error: snackbarMessage })
      } catch (error) {
        if (error.code === 422025) {
          showDialog(screenId, DialogStateEnum.FAILURE, 'accountApi.coolDownPeriodHeader', 'accountApi.pendingRequestToIncreaseDepositLimit')
        } else {
          let errorMsg = 'accountApi.postCashLimitUpdateFailed'
          if (error.code === 422026) {
            errorMsg = 'accountApi.putDepositLimitDataAlredayMaximumLimit'
          }
          const snackbarData = { id: screenId, status: SnackbarStatusEnum.ERROR, error: errorMsg }
          Sentry.log(`Post cash limit data: ${{ error: snackbarData }}`)
          self.rootStore.ToasterStore.showSnackbar(snackbarData)
        }
        self.isLoading = false
        // showDialog(screenId, DIALOG_STATE.FAILURE)
        yield getParent<TableLimitStoreType>(self).getTableLimitData(screenId)
      }
    })
    return {
      updateCashLimitData,
      updateSelectedOption,
      onCancelClick,
      postCashLimitData,
      showDialog,
      getFilteredOptionsList
    }
  })

export default CashLimitStore
