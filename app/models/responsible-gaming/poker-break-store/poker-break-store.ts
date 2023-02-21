import { types, flow } from 'mobx-state-tree'
import { Alert } from 'react-native'

import { DIALOG_STATE } from '@constants'
import { DATE_FORMAT, Device, formatDate, getAppInstanceId } from '@utils'

import { Api } from '../../../services/account-api/network/api'
import { withRootStore } from '../../extensions/with-root-store'
import { withEnvironment } from '../../extensions/with-environment'
import { ERROR_CODES } from '../../../services/account-api/network/api-error-code'

const dateFormatToSave = (date) => formatDate(date, DATE_FORMAT.YYYY_MM_DD)

const pokerBreakActions = self => ({
  updatePokerBreakData: (pokerStoreData) => {
    self.pokerBreakOptionList = pokerStoreData.options
  },

  updateSelectedOption: (value) => {
    self.selectedOption = value
  },

  updateSelfExclusionDate: (date) => {
    self.selfExclusionDate = date
  },

  updateDeleteAccountState: (status: boolean) => {
    self.deleteAccount = status
  },

  getPokerBreakData: flow(function* () {
    self.isPokerBreakDataLoading = true
    try {
      const data = yield Api.getPokerBreakData()
      const { msg = {} } = data
      const { pokerBreakOptionList } = msg
      self.isPokerBreakDataLoading = false
      self.updatePokerBreakData(pokerBreakOptionList)
    } catch (error) {
      self.isPokerBreakDataLoading = false
      self.rootStore.showApiError({ error, defaultError: 'getPokerBreakDataFailed', sentryLogText: 'getPokerBreakData' })
    }
  }),

  postPokerBreakData: flow(function* (screenId: string, customDate: string, otp: number) {
    const updatedSelectedValue = {
      'poker_break': self.selectedOption.value,
      'custom_date': customDate,
      otp,
      'app_instance_id': yield getAppInstanceId(),
      'app_type': Device.appType
    }
    try {
      self.isPokerBreakRequestInProgress = true
      yield Api.putResponsibleGamingData(updatedSelectedValue)
      self.env.lobbyConnector.updateResponsibleGamingData()
      self.isPokerBreakRequestInProgress = false
      self.rootStore.OtpStore.clearOtpData()
      self.rootStore.ToasterStore.showDialog({
        id: screenId,
        status: DIALOG_STATE.SUCCESS,
        message: 'responsibleGaming.successPokerBreakMessage',
        note: null,
        backdropPressDisabled: true,
        buttons: [
          {
            actionText: 'OKAY',
            action: () => {
              self.rootStore.AuthStore.logout()
            },
          },
        ],
      })

    } catch (error) {
      self.isPokerBreakRequestInProgress = false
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
  }),

  onOTPSubmit: (otp) => {
    if (otp) {
      if (self.deleteAccount) {
        Alert.alert(
          "Hold on!",
          "Are you sure you want to delete your account?", [
            {
              text: "YES",
              style: "destructive",
              onPress: () => self.postPokerBreakData("SelfExclusion", dateFormatToSave(self.selfExclusionDate), otp)
            },
            {
              text: "Cancel",
              onPress: () => null,
              style: "cancel"
            }
          ]
        )
      }
      else {
        self.postPokerBreakData("SelfExclusion", dateFormatToSave(self.selfExclusionDate), otp)
      }
    }
  }

})

export const PokerBreakModel = types
  .model('PokerBreakStore')
  .extend(withRootStore)
  .extend(withEnvironment)
  .actions(pokerBreakActions)
  .volatile(() => ({
    pokerBreakOptionList: [],
    isPokerBreakDataLoading: true,
    isPostPokerBreakDataLoading: false,
    selectedOption: { label: '', value: '' },
    deleteAccount: false,
    selfExclusionDate: null,
    isPokerBreakRequestInProgress: null
  }))
