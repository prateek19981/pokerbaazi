import { types, flow } from 'mobx-state-tree'

import { Api } from '../../../services/account-api/network/api'
import { withRootStore } from '../../extensions/with-root-store'
import { withEnvironment } from '../../extensions/with-environment'
import { ERROR_CODES } from '../../../services/account-api/network/api-error-code'

const options = types.model('options', {
  label: types.string,
  value: types.string,
})

export const PokerBreakModel = types
  .model('PokerBreakStore', {
    pokerBreakOptionList: types.array(options),
    // selectedOption: options,
    defaultOption: options,
  })
  .extend(withRootStore)
  .extend(withEnvironment)
  .volatile(() => ({
    isPokerBreakDataLoading: true,
    isPostPokerBreakDataLoading: false,
    isOtpVerifying: false,
    isOtpVerified: false,
    isSelfExcluded: false,
    selectedOption: { label: '', value: '' },
    deleteAccount: false,
    selfExclusionDate: null
  }))
  .actions((self) => {
    const updatePokerBreakData = (pokerStoreData) => {
      self.pokerBreakOptionList = pokerStoreData.options
    }

    const updateSelectedOption = (value) => {
      self.selectedOption = value
    }

    const updateSelfExclusionStatus = (status: boolean) => {
      self.isSelfExcluded = status
    }

    const updateSelfExclusionDate = (date) => {
      self.selfExclusionDate = date
    }

    const updateDeleteAccountState = (status: boolean) => {
      self.deleteAccount = status
    }

    const onCancelClick = () => {
      const { value = '', label = '' } = self.defaultOption
      self.selectedOption = { label, value }
    }

    const getPokerBreakData = flow(function* () {
      self.isPokerBreakDataLoading = true
      try {
        const data = yield Api.getPokerBreakData()
        const { msg = {} } = data
        const { pokerBreakOptionList } = msg
        self.isPokerBreakDataLoading = false
        updatePokerBreakData(pokerBreakOptionList)
      } catch (error) {
        self.isPokerBreakDataLoading = false
        self.rootStore.showApiError({ error, defaultError: 'getPokerBreakDataFailed', sentryLogText: 'getPokerBreakData' })
      }
    })

    const postPokerBreakData = flow(function* (screenId: string, customDate: string, otp: number) {
      const updatedSelectedValue = {
        'poker_break': self.selectedOption.value,
        'custom_date': customDate,
        otp
      }
      try {
        self.isPostPokerBreakDataLoading = true
        yield Api.putResponsibleGamingData(updatedSelectedValue)
        self.env.lobbyConnector.updateResponsibleGamingData()
        self.isPostPokerBreakDataLoading = false
        updateSelfExclusionStatus(true)
      } catch (error) {
        self.isPostPokerBreakDataLoading = false
        if ([ERROR_CODES.OTP_INCORRECT, ERROR_CODES.OTP_EXPIRED, ERROR_CODES.OTP_LIMIT_EXCEED].includes(error.code)) {
          self.rootStore.OtpStore.setOtpError(true)
        } else {
          if (error.code === ERROR_CODES.POKER_BREAK_LIMIT_EXCEEDED) {
            self.rootStore.showApiError({
              error,
              defaultError: 'pokerBreakLimitExceeded',
              sentryLogText: 'putResponsibleGamingData',
            })
          } else {
            self.rootStore.showApiError({
              error,
              defaultError: 'selfExclusionFailed',
              sentryLogText: 'putResponsibleGamingData',
            })
          }
        }
      }
    })

    return {
      updatePokerBreakData,
      updateSelectedOption,
      getPokerBreakData,
      postPokerBreakData,
      onCancelClick,
      updateSelfExclusionStatus,
      updateSelfExclusionDate,
      updateDeleteAccountState
    }
  })
