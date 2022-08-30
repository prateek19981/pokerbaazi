import { flow, types } from 'mobx-state-tree'

import { Api } from '@services'

import { withRootStore } from '../../models/extensions/with-root-store'
import { ERROR_CODES } from '../../services/account-api/network/api-error-code'

export const RedeemGiftCardModel = types
  .model('RedeemGiftCard')
  .extend(withRootStore)
  .volatile(() => ({
    isLoading: false,
    isCodeVerified: false,
    verifyCodeErrorMsg: '',
    redeemedGiftCard: null,
    redeemCardErrorMsg: ''
  }))
  .actions((self) => {

    const verifyGiftCardCode = (code) => {
      const VERIFY_CODE_REGEX = /^VR[a-zA-Z0-9_]{8}$/
      if (VERIFY_CODE_REGEX.test(code)) {
        self.isCodeVerified = true
        if (self.verifyCodeErrorMsg) {
          self.verifyCodeErrorMsg = ''
        }
      } else {
        if (self.isCodeVerified) {
          self.isCodeVerified = false
        }
        self.verifyCodeErrorMsg = 'This card is invalid'
      }
    }

    const redeemGiftCard = flow(function*(screenId, code) {
      self.isLoading = true
      if (self.redeemCardErrorMsg) {
        self.redeemCardErrorMsg = ''
      }

      try {
        const data = yield Api.redeemGiftCard({ code })
        self.redeemedGiftCard = data.msg
        self.rootStore.UserStore.updateSelectedStateName(data.msg?.userSelectedState)
        self.isLoading = false
      } catch (error) {
        self.isLoading = false
        self.isCodeVerified = false
        const dynamicValues = {}
        if (error.code === ERROR_CODES.USER_FROM_BANNED_STATE) {
          dynamicValues["STATE_NAME"] = error.message
        }
        self.rootStore.showApiError({ error, dynamicValues, defaultError: 'postRedeemGiftCardFailed', sentryLogText: 'redeemGiftCard' })
      }
      self.isLoading = false
    })

    const reset = () => {
      self.redeemCardErrorMsg = ''
      self.redeemedGiftCard = null
      self.verifyCodeErrorMsg = ''
      self.isCodeVerified = false
    }

    return { verifyGiftCardCode, redeemGiftCard, reset }

  })
