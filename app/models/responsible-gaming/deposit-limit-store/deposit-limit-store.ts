import { Sentry } from '@services'
import { types, getRoot, clone, flow } from 'mobx-state-tree'

import { Api } from '../../../services/account-api/network/api'
import { cooldownDaysCalculator } from '../../../services/account-api/utils'
import { SnackbarModel, SnackbarStatusEnum, DialogStateEnum, DialogModel, typeOfDialogStatus } from '../../constants'
import { transactionLimitValidationErrors } from '../responsible-gaming-store-data'

const limits = types.model('limits', {
  numberOfTransactions: types.string,
  depositLimitAmount: types.string,
})

const depositStore = types.model({
  limitPerTransaction: limits,
  limitPerDay: limits,
  limitPerWeek: limits,
  limitPerMonth: limits,
})

const errortypes = types.model('errortypes', {
  dayLowerthanPerTransaction: types.boolean,
  weekLowerthanPerDay: types.boolean,
  monthLowerthanWeek: types.boolean,
  limitPerTransaction: types.boolean
})

const errors = types.model('errors', {
  numberOfTransactions: errortypes,
  depositLimitAmount: errortypes,
})

const DepositLimitStore = types
  .model('DepositLimitStore', {
    originalStore: depositStore,
    editStore: depositStore,
    errors: errors,
    updatedDate: types.string,
    isWinningPlayer: types.boolean,
    snackbars: types.map(SnackbarModel),
    dialogs: types.map(DialogModel),
  })
  .volatile(() => ({
    activeField: { numberOfTransactions: '', depositLimitAmount: '' },
    isDecreaseLimitMode: false,
    isIncreaseLimitMode: false,
    daysForCooldown: 7,
    isDepositLimitDataLoading: false,
    isPostDepositLimitDataLoading: false
  }))
  .views((self) => ({
    get isUserInCooldown() {
      return cooldownDaysCalculator(self.updatedDate) < self.daysForCooldown
    },

    get daysTillCooldown() {
      return self.daysForCooldown - cooldownDaysCalculator(self.updatedDate)
    },
  }))
  .actions((self) => {
    const showDialog = (screenId: string, status: typeOfDialogStatus, header?: string, message?: string, note?: string, buttons?: any, dynamicValues = {}) => {
      self.dialogs.put({ id: screenId, status, header, message, note }).addDialogButtons(buttons || [])
    }

    const showDynamicDialog = (screenId: string, status: typeOfDialogStatus, header?: string, message?: string, dynamicValues = {}) => {
      self.dialogs.put({ id: screenId, status, header, message }).setDynamicValues(dynamicValues)
    }

    const hideDialog = (screenId: string) => {
      self.dialogs.delete(screenId)
    }

    const updateUpdatedDate = (value) => {
      self.updatedDate = value
    }

    const updateOriginalStore = (data) => {
      const { limitPerTransaction, limitPerDay, limitPerWeek, limitPerMonth } = data
      self.originalStore.limitPerDay = limitPerDay
      self.originalStore.limitPerMonth = limitPerMonth
      self.originalStore.limitPerTransaction = limitPerTransaction
      self.originalStore.limitPerWeek = limitPerWeek
    }

    const clearErrors = () => {
      self.errors = transactionLimitValidationErrors
    }

    const updateEditStore = (data) => {
      const { limitPerTransaction, limitPerDay, limitPerWeek, limitPerMonth } = data
      self.editStore.limitPerDay = limitPerDay
      self.editStore.limitPerMonth = limitPerMonth
      self.editStore.limitPerTransaction = limitPerTransaction
      self.editStore.limitPerWeek = limitPerWeek
    }

    const resetEditStore = () => {
      const { limitPerTransaction, limitPerDay, limitPerWeek, limitPerMonth } = self.originalStore
      self.editStore.limitPerDay = {
        numberOfTransactions: limitPerDay.numberOfTransactions,
        depositLimitAmount: limitPerDay.depositLimitAmount
      }
      self.editStore.limitPerMonth = {
        numberOfTransactions: limitPerMonth.numberOfTransactions,
        depositLimitAmount: limitPerMonth.depositLimitAmount
      }
      self.editStore.limitPerTransaction = {
        numberOfTransactions: limitPerTransaction.numberOfTransactions,
        depositLimitAmount: limitPerTransaction.depositLimitAmount
      }
      self.editStore.limitPerWeek = {
        numberOfTransactions: limitPerWeek.numberOfTransactions,
        depositLimitAmount: limitPerWeek.depositLimitAmount
      }
      clearErrors()
    }

    const updateDecreaseLimitMode = (value) => {
      self.isDecreaseLimitMode = value
    }

    const updateIncreaseLimitMode = (value) => {
      self.isIncreaseLimitMode = value
    }

    const updateActiveField = (column, id) => {
      self.activeField[column] = id
    }

    const handleCancelClick = () => {
      self.isDecreaseLimitMode = false
      self.isIncreaseLimitMode = false
      self.activeField = { numberOfTransactions: '', depositLimitAmount: '' }
      const originalStore = clone(self.originalStore)
      self.editStore = originalStore
    }

    const getDespositLimitData = flow(function*(screenId: string) {
      self.isDepositLimitDataLoading = true
      // self.snackbars.put({ id: screenId, status: SnackbarStatusEnum.PENDING, error: '' })
      try {
        const response = yield Api.getDespositLimitData()
        const { msg } = response
        const { updatedDate, isWinningPlayer } = msg
        self.isWinningPlayer = isWinningPlayer
        updateUpdatedDate(updatedDate)
        updateOriginalStore(msg)
        updateEditStore(msg)
        self.isDepositLimitDataLoading = false
        // self.snackbars.put({ id: screenId, status: SnackbarStatusEnum.DONE, error: '' })
      } catch (error) {
        const snackbarData = { id: screenId, status: SnackbarStatusEnum.ERROR, error: 'accountApi.getDespositLimitDataFailed' }
        self.isDepositLimitDataLoading = false
        Sentry.log(`Get desposit limit data error: ${JSON.stringify({ error: snackbarData })}`)
        self.snackbars.put(snackbarData)
      }
    })

    const postDepositLimitData = flow(function* (screenId: string) {
      const editStore = self.editStore
      const updatedData = {
        'transaction_amt_limit': parseInt(editStore.limitPerTransaction.depositLimitAmount),
        'daily_amt_limit': parseInt(editStore.limitPerDay.depositLimitAmount),
        'daily_no_of_trans': parseInt(editStore.limitPerDay.numberOfTransactions),
        'weekly_amt_limit': parseInt(editStore.limitPerWeek.depositLimitAmount),
        'weekly_no_of_trans': parseInt(editStore.limitPerWeek.numberOfTransactions),
        'monthly_amt_limit': parseInt(editStore.limitPerMonth.depositLimitAmount),
        'monthly_no_of_trans': parseInt(editStore.limitPerMonth.numberOfTransactions),
      }
      const payload = self.isDecreaseLimitMode
        ? { 'operation_type': 'decrease', ...updatedData }
        : self.isWinningPlayer ? { 'operation_type': 'increase', ...updatedData } : { 'operation_type': 'increase' }
      self.isPostDepositLimitDataLoading = true
      self.snackbars.put({ id: screenId, status: SnackbarStatusEnum.PENDING, error: '' })
      try {
        const { msg } = yield Api.putDepositLimitData(payload)
        self.isPostDepositLimitDataLoading = false
        if (self.isDecreaseLimitMode) {
          self.snackbars.put({ id: screenId, status: SnackbarStatusEnum.SUCCESS, error: 'accountApi.decreaseDepositeLimitSuccess' })
        } else {
          if (self.isWinningPlayer) {
            self.snackbars.put({
              id: screenId,
              status: SnackbarStatusEnum.SUCCESS,
              error: 'accountApi.increaseDepositeLimitSuccess'
            })
          } else {
            self.snackbars.put({
              id: screenId,
              status: SnackbarStatusEnum.SUCCESS,
              error: 'accountApi.increaseDepositeLimitRequestedSuccess'
            })
          }
        }
        yield getDespositLimitData(screenId)
      } catch (error) {
        self.isPostDepositLimitDataLoading = false
        Sentry.log(`Post deposit limit data error: ${JSON.stringify({ id: screenId, status: SnackbarStatusEnum.ERROR, error })}`)
        if (error.code === 422026) {
          self.snackbars.put({ id: screenId, status: SnackbarStatusEnum.ERROR, error: 'accountApi.putDepositLimitDataAlredayMaximumLimit' })
        } else if (error.code === 422025) {
          showDialog(screenId, DialogStateEnum.FAILURE, 'accountApi.coolDownPeriodHeader', 'accountApi.pendingRequestToIncreaseDepositLimit')
        } else {
          self.snackbars.put({
            id: screenId,
            status: SnackbarStatusEnum.ERROR,
            error: 'accountApi.postDepositLimitDataFailed'
          })
        }
        yield getDespositLimitData(screenId)
      }
    })

    const handleValueChange = (id = '', name = '', value = '') => {
      const { editStore, originalStore, errors } = self
      const { limitPerDay, limitPerMonth, limitPerWeek, limitPerTransaction } = editStore
      const {
        limitPerDay: originalLimitPerDay,
        limitPerMonth: originalLimitPerMonth,
        limitPerWeek: originalLimitPerWeek,
        limitPerTransaction: originalLimitPerTransaction,
      } = originalStore

      const LIMIT_PER_TRANSACTION = 'limitPerTransaction'
      const LIMIT_PER_DAY = 'limitPerDay'
      const LIMIT_PER_WEEK = 'limitPerWeek'
      const LIMIT_PER_MONTH = 'limitPerMonth'
      const DEPOSIT_LIMIT_AMOUNT = 'depositLimitAmount'
      const DAY_LOWER_THAN_PER_TRANSACTION = 'dayLowerthanPerTransaction'
      const WEEK_LOWER_THAN_PER_DAY = 'weekLowerthanPerDay'
      const MONTH_LOWER_THAN_WEEK = 'monthLowerthanWeek'
      const minValue = 0
      const maxValue = 500000
      const config = {
        numberOfTransactions: {
          NUMBER_OF_DAY_IN_WEEK: 4,
          NUMBER_OF_WEEK_IN_MONTH: 3
        },
        depositLimitAmount: {
          NUMBER_OF_DAY_IN_WEEK: 6,
          NUMBER_OF_WEEK_IN_MONTH: 4
        },
      }
      const parsedValue = value
      const newValue = parsedValue ? parseInt(parsedValue) : minValue
      updateActiveField(name, id)
      if (self.isDecreaseLimitMode) {
        switch (id) {
          case LIMIT_PER_TRANSACTION:
            if (newValue <= originalLimitPerTransaction[name] && newValue >= minValue) {
              limitPerTransaction[name] = newValue.toString()
            }
            break
          case LIMIT_PER_DAY:
            if (newValue <= originalLimitPerDay[name] && newValue >= minValue) {
              limitPerDay[name] = newValue.toString()
              if (+originalLimitPerWeek[name] >= config[name].NUMBER_OF_DAY_IN_WEEK * newValue) {
                limitPerWeek[name] = (config[name].NUMBER_OF_DAY_IN_WEEK * newValue).toString()
              } else {
                limitPerWeek[name] = originalLimitPerWeek[name]
              }
              if (+originalLimitPerMonth[name] >= config[name].NUMBER_OF_DAY_IN_WEEK * config[name].NUMBER_OF_WEEK_IN_MONTH * newValue) {
                limitPerMonth[name] = (config[name].NUMBER_OF_DAY_IN_WEEK * config[name].NUMBER_OF_WEEK_IN_MONTH * newValue).toString()
              } else {
                limitPerMonth[name] = originalLimitPerMonth[name]
              }
              errors[name][DAY_LOWER_THAN_PER_TRANSACTION] = newValue < parseInt(limitPerTransaction[name])
              errors[name][WEEK_LOWER_THAN_PER_DAY] = false
              errors[name][MONTH_LOWER_THAN_WEEK] = false
            }
            break
          case LIMIT_PER_WEEK:
            if (newValue <= originalLimitPerWeek[name] && newValue >= minValue) {
              limitPerWeek[name] = newValue.toString()
              if (+originalLimitPerMonth[name] >= config[name].NUMBER_OF_WEEK_IN_MONTH * newValue) {
                limitPerMonth[name] = (config[name].NUMBER_OF_WEEK_IN_MONTH * newValue).toString()
              } else {
                limitPerMonth[name] = originalLimitPerMonth[name]
              }
              errors[name][WEEK_LOWER_THAN_PER_DAY] = newValue < parseInt(limitPerDay[name])
              errors[name][MONTH_LOWER_THAN_WEEK] = false
            }
            break
          case LIMIT_PER_MONTH:
            if (newValue <= originalLimitPerMonth[name] && newValue >= minValue) {
              limitPerMonth[name] = newValue.toString()
              errors[name][MONTH_LOWER_THAN_WEEK] = newValue < parseInt(limitPerWeek[name])
            }
            break
          default:
            break
        }
      } else {
        switch (id) {
          case LIMIT_PER_TRANSACTION:
            if (newValue <= maxValue) {
              limitPerTransaction[name] = newValue.toString()
              if (newValue > limitPerDay[name]) {
                limitPerDay[name] = newValue.toString()
                limitPerWeek[name] = (config[name].NUMBER_OF_DAY_IN_WEEK * newValue).toString()
                limitPerMonth[name] = (config[name].NUMBER_OF_DAY_IN_WEEK * config[name].NUMBER_OF_WEEK_IN_MONTH * newValue).toString()
              }
              errors[name][LIMIT_PER_TRANSACTION] = newValue < originalLimitPerTransaction[name]
            }
            break
          case LIMIT_PER_DAY:
            if (newValue <= maxValue) {
              limitPerDay[name] = newValue.toString()
              limitPerWeek[name] = (config[name].NUMBER_OF_DAY_IN_WEEK * newValue).toString()
              limitPerMonth[name] = (config[name].NUMBER_OF_DAY_IN_WEEK * config[name].NUMBER_OF_WEEK_IN_MONTH * newValue).toString()
              errors[name][DAY_LOWER_THAN_PER_TRANSACTION] = newValue < parseInt(limitPerTransaction[name])
              errors[name][WEEK_LOWER_THAN_PER_DAY] = false
              errors[name][MONTH_LOWER_THAN_WEEK] = false
            }
            errors[name][DAY_LOWER_THAN_PER_TRANSACTION] = newValue < originalLimitPerDay[name]
            break
          case LIMIT_PER_WEEK:
            if (newValue <= maxValue * config[name].NUMBER_OF_DAY_IN_WEEK) {
              limitPerWeek[name] = newValue.toString()
              limitPerMonth[name] = (config[name].NUMBER_OF_WEEK_IN_MONTH * newValue).toString()
              errors[name][WEEK_LOWER_THAN_PER_DAY] = newValue < parseInt(limitPerDay[name])
              errors[name][MONTH_LOWER_THAN_WEEK] = false
            }
            errors[name][WEEK_LOWER_THAN_PER_DAY] = newValue < originalLimitPerWeek[name]
            break
          case LIMIT_PER_MONTH:
            if (newValue <= maxValue * config[name].NUMBER_OF_DAY_IN_WEEK * config[name].NUMBER_OF_WEEK_IN_MONTH) {
              limitPerMonth[name] = newValue.toString()
              errors[name][MONTH_LOWER_THAN_WEEK] = newValue < parseInt(limitPerWeek[name])
            }
            errors[name][MONTH_LOWER_THAN_WEEK] = newValue < originalLimitPerMonth[name]
            break
          default:
            break
        }
      }
    }

    const clearRequests = () => {
      self.snackbars.clear()
    }

    const removeRequest = (id: string) => {
      self.snackbars.delete(id)
    }

    return {
      updateDecreaseLimitMode,
      updateIncreaseLimitMode,
      updateActiveField,
      handleCancelClick,
      getDespositLimitData,
      postDepositLimitData,
      handleValueChange,
      showDialog,
      hideDialog,
      clearRequests,
      removeRequest,
      updateEditStore,
      clearErrors,
      resetEditStore,
      showDynamicDialog
    }
  })

export default DepositLimitStore
