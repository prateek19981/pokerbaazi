import { otpErrorMappingRg } from '@constants'
import { Api } from '@services'
import { flow, types, ModelActions } from 'mobx-state-tree'

import { withRootStore } from '../../extensions/with-root-store'

const depositLimitActions = (self): ModelActions => ({
  getDepositLimitData: flow(function *() {
    try {
      const response = yield Api.getResponsibleGamingData({ info_of: 'deposit' })

      const { msg } = response
      const {
        dailyLimits,
        weeklyLimits,
        monthlyLimits,
        playerCategory,
        updatedDate,
        cooldownDate,
        isLimitSetByAdmin,
        maxDailyLimit,
        isRequestAlreadyPending
      } = msg.depositLimits || {}
      self.limitPerDay = dailyLimits
      self.limitPerWeek = weeklyLimits
      self.limitPerMonth = monthlyLimits
      self.playerCategory = playerCategory
      self.updatedDate = updatedDate
      self.inputAmount = dailyLimits.depositLimitAmount || 0

      self.cooldownDate = cooldownDate
      self.isLimitSetByAdmin = isLimitSetByAdmin
      self.maxDailyLimit = maxDailyLimit
      if (cooldownDate) {
        const cooldownTimeRemaining = new Date(cooldownDate).getTime() - new Date().getTime()
        self.isUserInCooldown = cooldownTimeRemaining > 0
      } else {
        self.isUserInCooldown = false
      }
      self.isDeclarationRequestPending = isRequestAlreadyPending
    } catch (error) {
      self.rootStore.onApiError({ error, defaultError: 'getDepositLimitDataFailed', sentryLogText: 'getDepositLimitData' })
    }
  }),
  updateCooldownDate: (cooldownDate: string): void => {
    self.cooldownDate = cooldownDate
  },
  updateInputAmount: (amount: number): void => {
    self.inputAmount = amount
  },

  postDepositLimitData: flow(function *(otp: string, isLimitAutoApproved: boolean) {
    const isIncreasingMode = Number(self.limitPerDay.depositLimitAmount) < self.inputAmount
    const payload = {
      operation_type: isIncreasingMode ? 'increase' : 'decrease',
      daily_amt_limit: self.inputAmount,
      declaration_form: !isLimitAutoApproved,
      otp
    }

    try {
      self.isPostDepositLimitInProgress = true
      yield Api.postResponsibleGamingData(payload)
      yield self.getDepositLimitData()
      self.isPostDepositLimitInProgress = false
      return { error: false, errorMessage: '' }
    } catch (error) {
      self.isPostDepositLimitInProgress = false
      if (error?.code && Object.keys(otpErrorMappingRg).includes(error.code)) {
        return { error: true, errorMessage: otpErrorMappingRg[error.code] }
      } else {
        self.rootStore.onApiError({ error, defaultError: 'putResponsibleGamingDataFailed', sentryLogText: 'putResponsibleGamingData' })
        return { error: true, errorMessage: '' }
      }
    }
  })
})

export const DepositLimitModel = types
  .model('DepositLimitStore')
  .extend(withRootStore)
  .actions(depositLimitActions)
  .volatile(() => ({
    limitPerDay: { numberOfTransactions: '', depositLimitAmount: '' },
    limitPerWeek: { numberOfTransactions: '', depositLimitAmount: '' },
    limitPerMonth: { numberOfTransactions: '', depositLimitAmount: '' },
    playerCategory: '',
    isPostDepositLimitDataLoading: false,
    updatedDate: '',
    cooldownDate: '',
    isLimitSetByAdmin: false,
    maxDailyLimit: 0,
    isUserInCooldown: false,
    isDeclarationRequestPending: false,
    isPostDepositLimitInProgress: false,
    inputAmount: 0
  }))
