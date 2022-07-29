import { clone, flow, types } from 'mobx-state-tree'

import { Api } from '../../../services/account-api/network/api'
import { DIALOG_STATE, SNACKBAR_STATUS, SnackbarStatus } from '@constants'
import { transactionLimitValidationErrors } from '../responsible-gaming-data'
import { withRootStore } from '../../extensions/with-root-store'
import { cooldownDaysCalculator } from '@utils'
import { ERROR_CODES } from '../../../services/account-api/network/api-error-code'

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

const errorTypes = types.model('errorTypes', {
  dayLowerThanPerTransaction: types.boolean,
  weekLowerThanPerDay: types.boolean,
  monthLowerThanWeek: types.boolean,
  limitPerTransaction: types.boolean
})

const errors = types.model('errors', {
  numberOfTransactions: errorTypes,
  depositLimitAmount: errorTypes,
})

const depositLimitActions = self => ({

  updateUpdatedDate: (value) => {
    self.updatedDate = value
  },

  updateOriginalStore: (data) => {
    const { limitPerTransaction, limitPerDay, limitPerWeek, limitPerMonth } = data
    self.originalStore.limitPerDay = limitPerDay
    self.originalStore.limitPerMonth = limitPerMonth
    self.originalStore.limitPerTransaction = limitPerTransaction
    self.originalStore.limitPerWeek = limitPerWeek
  },

  clearErrors: () => {
    self.errors = transactionLimitValidationErrors
  },

  updateEditStore: (data) => {
    const { limitPerTransaction, limitPerDay, limitPerWeek, limitPerMonth } = data
    self.editStore.limitPerDay = limitPerDay
    self.editStore.limitPerMonth = limitPerMonth
    self.editStore.limitPerTransaction = limitPerTransaction
    self.editStore.limitPerWeek = limitPerWeek
  },

  resetEditStore: () => {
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
    self.clearErrors()
  },

  updateDecreaseLimitMode: (value) => {
    self.isDecreaseLimitMode = value
  },

  updateIncreaseLimitMode: (value) => {
    self.isIncreaseLimitMode = value
  },

  updateActiveField: (column, id) => {
    self.activeField[column] = id
  },

  handleCancelClick: () => {
    self.isDecreaseLimitMode = false
    self.isIncreaseLimitMode = false
    self.activeField = { numberOfTransactions: '', depositLimitAmount: '' }
    self.editStore = clone(self.originalStore)
  },

  getDepositLimitData: flow(function*() {
    self.isDepositLimitDataLoading = true
    try {
      const response = yield Api.getDepositLimitData()
      const { msg } = response
      const { updatedDate, isWinningPlayer, depositLevel, depositLimitCoolingPeriod } = msg
      self.isWinningPlayer = isWinningPlayer
      self.depositLevel = depositLevel
      self.depositLimitCoolingPeriod = depositLimitCoolingPeriod
      self.updateUpdatedDate(updatedDate)
      self.updateOriginalStore(msg)
      self.updateEditStore(msg)
      self.isDepositLimitDataLoading = false
    } catch (error) {
      self.isDepositLimitDataLoading = false
      self.rootStore.showApiError({ error, defaultError: 'getDepositLimitDataFailed', sentryLogText: 'getDepositLimitData' })
    }
  }),

  postDepositLimitData: flow(function* () {
    const editStore = self.editStore
    const updatedData = {
      transaction_amt_limit: parseInt(editStore.limitPerTransaction.depositLimitAmount),
      daily_amt_limit: parseInt(editStore.limitPerDay.depositLimitAmount),
      daily_no_of_trans: parseInt(editStore.limitPerDay.numberOfTransactions),
      weekly_amt_limit: parseInt(editStore.limitPerWeek.depositLimitAmount),
      weekly_no_of_trans: parseInt(editStore.limitPerWeek.numberOfTransactions),
      monthly_amt_limit: parseInt(editStore.limitPerMonth.depositLimitAmount),
      monthly_no_of_trans: parseInt(editStore.limitPerMonth.numberOfTransactions),
    }
    const payload = self.isDecreaseLimitMode
      ? { 'operation_type': 'decrease', ...updatedData }
      : { 'operation_type': 'increase', ...updatedData }
    self.isPostDepositLimitDataLoading = true
    try {
      yield Api.putDepositLimitData(payload)
      self.isPostDepositLimitDataLoading = false
      if (self.isDecreaseLimitMode) {
        self.rootStore.ToasterStore.showSnackbar({
          status: SNACKBAR_STATUS.SUCCESS,
          error: 'accountApi.decreaseDepositLimitSuccess'
        })
      } else {
        if (self.isWinningPlayer) {
          self.rootStore.ToasterStore.showSnackbar({
            status: SNACKBAR_STATUS.SUCCESS,
            error: 'accountApi.increaseDepositLimitSuccess'
          })
        } else {
          self.rootStore.ToasterStore.showSnackbar({
            status: SNACKBAR_STATUS.SUCCESS,
            error: 'accountApi.increaseDepositLimitRequestedSuccess'
          })
        }
      }
      yield self.getDepositLimitData()
    } catch (error) {
      self.isPostDepositLimitDataLoading = false
      if (error.code === ERROR_CODES.POKER_DEPOSIT_LIMIT_COOLDOWN) {
        self.rootStore.ToasterStore.showDialog({
          status: DIALOG_STATE.FAILURE,
          header: 'accountApi.coolDownPeriodHeader',
          message: 'accountApi.pendingRequestToIncreaseDepositLimit'
        })
      } else {
        self.rootStore.showApiError({ error, defaultError: 'postDepositLimitDataFailed', sentryLogText: 'putDepositLimitData' })
      }
      yield self.getDepositLimitData()
    }
  }),

  updateDepositLimit: flow(function *() {
    try {
      const editStore = self.editStore
      const payload = {
        declaration_form: true,
        operation_type: "increase",
        transaction_amt_limit: parseInt(editStore.limitPerTransaction.depositLimitAmount),
        daily_amt_limit: parseInt(editStore.limitPerDay.depositLimitAmount),
        daily_no_of_trans: parseInt(editStore.limitPerDay.numberOfTransactions),
        weekly_amt_limit: parseInt(editStore.limitPerWeek.depositLimitAmount),
        weekly_no_of_trans: parseInt(editStore.limitPerWeek.numberOfTransactions),
        monthly_amt_limit: parseInt(editStore.limitPerMonth.depositLimitAmount),
        monthly_no_of_trans: parseInt(editStore.limitPerMonth.numberOfTransactions),
      }
      yield Api.putDepositLimitData(payload)
      self.rootStore.ToasterStore.showDialog({
        id: 'DeclarationForm',
        status: DIALOG_STATE.REQUESTED,
        header: 'responsibleGaming.depositLimitChangeRequestedHeader',
        message: 'responsibleGaming.depositLimitChangeRequestedMessage',
        note: null,
        buttons: [{ actionText: 'OKAY' }]
      })
    }
    catch (error) {
      if ([ERROR_CODES.POKER_DEPOSIT_LIMIT_REQUEST_PENDING, ERROR_CODES.POKER_DEPOSIT_LIMIT_COOLDOWN].includes(error.code)) {
        self.rootStore.ToasterStore.showDialog({
          status: DIALOG_STATE.FAILURE,
          header: 'accountApi.coolDownPeriodHeader',
          message: 'accountApi.pendingRequestToIncreaseDepositLimit'
        })
      } else {
        self.rootStore.ToasterStore.showSnackbar({ status: SnackbarStatus.ERROR, error: 'emptyStateMessages.somethingWentWrong' })
      }
    }
  }),

  handleValueChange: (id = '', name = '', value = '') => {
    const { editStore, originalStore, errors, depositLevel } = self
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
    const DAY_LOWER_THAN_PER_TRANSACTION = 'dayLowerThanPerTransaction'
    const WEEK_LOWER_THAN_PER_DAY = 'weekLowerThanPerDay'
    const MONTH_LOWER_THAN_WEEK = 'monthLowerThanWeek'
    const minValue = 0
    const config = (depositLevel === 'CAT_A') ? self.rootStore.AppStaticConfigStore.responsibleGamingConfig.catA
      : (depositLevel === 'CAT_B') ? self.rootStore.AppStaticConfigStore.responsibleGamingConfig.catB
          : self.rootStore.AppStaticConfigStore.responsibleGamingConfig.catC
    /* {
      numberOfTransactions: {
        numberOfDaysInWeek: (depositLevel === 'CAT_C' ? 6 : 7),
        numberOfDaysInMonth: (depositLevel === 'CAT_C' ? 24 : 30),
        numberOfWeeksInMonth: 3,
        maxValue: 13
      },
      depositLimitAmount: {
        numberOfDaysInWeek: (depositLevel === 'CAT_C' ? 6 : 7),
        numberOfDaysInMonth: (depositLevel === 'CAT_C' ? 24 : 30),
        numberOfWeeksInMonth: 4,
        maxValue: 1000000
      },
    } */
    // const maxLosingPlayer = {
    //   limitPerTransaction: 75000,
    //   limitPerDay: 150000
    // }
    const parsedValue = value
    const newValue = parsedValue ? parseInt(parsedValue) : minValue
    self.updateActiveField(name, id)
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
            if (+originalLimitPerWeek[name] >= config[name].numberOfDaysInWeek * newValue) {
              limitPerWeek[name] = (config[name].numberOfDaysInWeek * newValue).toString()
            } else {
              limitPerWeek[name] = originalLimitPerWeek[name]
            }
            if (+originalLimitPerMonth[name] >= config[name].numberOfDaysInMonth * newValue) {
              limitPerMonth[name] = (config[name].numberOfDaysInMonth * newValue).toString()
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
            if (+originalLimitPerMonth[name] >= newValue / config[name].numberOfDaysInWeek * config[name].numberOfDaysInMonth) {
              limitPerMonth[name] = (newValue / config[name].numberOfDaysInWeek * config[name].numberOfDaysInMonth).toFixed(2).toString()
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
          // if (newValue <= (self.isWinningPlayer ? config[name].maxValue : maxLosingPlayer.limitPerTransaction)) {
          if (newValue <= config[name].maxValue) {
            limitPerTransaction[name] = newValue.toString()
            if (newValue > limitPerDay[name]) {
              limitPerDay[name] = newValue.toString()
              limitPerWeek[name] = (config[name].numberOfDaysInWeek * newValue).toString()
              limitPerMonth[name] = (config[name].numberOfDaysInMonth * newValue).toString()
            }
            errors[name][LIMIT_PER_TRANSACTION] = newValue < originalLimitPerTransaction[name]
          }
          break
        case LIMIT_PER_DAY:
          // if (newValue <= (!self.isWinningPlayer && name !== 'numberOfTransactions' ? maxLosingPlayer.limitPerDay : config[name].maxValue)) {
          if (newValue <= config[name].maxValue) {
            limitPerDay[name] = newValue.toString()
            limitPerWeek[name] = (config[name].numberOfDaysInWeek * newValue).toString()
            limitPerMonth[name] = (config[name].numberOfDaysInMonth * newValue).toString()
            errors[name][DAY_LOWER_THAN_PER_TRANSACTION] = newValue < parseInt(limitPerTransaction[name])
            errors[name][WEEK_LOWER_THAN_PER_DAY] = false
            errors[name][MONTH_LOWER_THAN_WEEK] = false
          }
          errors[name][DAY_LOWER_THAN_PER_TRANSACTION] = newValue < originalLimitPerDay[name]
          break
        case LIMIT_PER_WEEK:
          if ((newValue <= config[name].maxValue * config[name].numberOfDaysInWeek) && (newValue <= limitPerDay[name] * config[name].numberOfDaysInWeek)) {
            limitPerWeek[name] = newValue.toString()
            limitPerMonth[name] = (newValue / config[name].numberOfDaysInWeek * config[name].numberOfDaysInMonth).toFixed(2).toString()
            errors[name][WEEK_LOWER_THAN_PER_DAY] = newValue < parseInt(limitPerDay[name])
            errors[name][MONTH_LOWER_THAN_WEEK] = false
          }
          errors[name][WEEK_LOWER_THAN_PER_DAY] = newValue < originalLimitPerWeek[name]
          break
        case LIMIT_PER_MONTH:
          if ((newValue <= config[name].maxValue * config[name].numberOfDaysInMonth) && (newValue <= limitPerDay[name] * config[name].numberOfDaysInMonth)) {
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
})

export const DepositLimitModel = types
  .model('DepositLimitStore', {
    originalStore: depositStore,
    editStore: depositStore,
    errors,
    updatedDate: types.string,
    isWinningPlayer: types.boolean,
  })
  .extend(withRootStore)
  .actions(depositLimitActions)
  .volatile(() => ({
    activeField: { numberOfTransactions: '', depositLimitAmount: '' },
    isDecreaseLimitMode: false,
    isIncreaseLimitMode: false,
    daysForCooldown: 7,
    isDepositLimitDataLoading: false,
    isPostDepositLimitDataLoading: false,
    depositLevel: '',
    depositLimitCoolingPeriod: 0,
  }))
  .views((self) => ({
    get isUserInCooldown() {
      if (self.depositLimitCoolingPeriod === 0) return false
      return cooldownDaysCalculator(self.updatedDate) < self.daysForCooldown
    },

    get daysTillCooldown() {
      return self.daysForCooldown - cooldownDaysCalculator(self.updatedDate)
    },
  }))
