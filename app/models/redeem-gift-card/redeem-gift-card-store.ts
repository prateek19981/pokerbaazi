import { flow, types } from 'mobx-state-tree'
import { Api } from '../../services/account-api/network/api'
import { withRootStore } from '../../models/extensions/with-root-store'

export const RedeemGiftCard = types
  .model('RedeemGiftCard').extend(withRootStore)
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
        self.isLoading = false
      } catch (error) {
        self.isLoading = false
        self.isCodeVerified = false
        if (error.code === 422104) {
          // self.rootStore.ToasterStore.showSnackbar({ id: screenId, status: SNACKBAR_STATUS.ERROR, error: `Resident of ${error.message} are restricted to make deposits` })
          self.redeemCardErrorMsg = `Resident of ${error.message} are restricted to make deposits`
        } else if (error?.code === 422127) {
          // const msg = error?.message || 'Invalid gift card code'
          // self.rootStore.ToasterStore.showSnackbar({ id: screenId, status: SNACKBAR_STATUS.ERROR, error: msg })
          self.redeemCardErrorMsg = error?.message || 'Invalid gift card code'
        }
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
