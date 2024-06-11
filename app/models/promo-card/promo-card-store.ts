import { flow, types } from 'mobx-state-tree'

import { Api } from '@services'

import { withRootStore } from '../../models/extensions/with-root-store'
import { SNACKBAR_STATUS } from '@constants'
import { translate } from '@translate'

export const PromoCardModel = types
  .model('PromoCardStore')
  .extend(withRootStore)
  .volatile(() => ({
    isPromoCodesLoading: true,
    isAllPromoCodesLoading: false,
    allPromoCards: [],
    promoCards: [],
  }))
  .actions((self) => {

    const updatePromoCards = (promoCardsData, codeType) => {
      if (codeType === 'my_offers') {
        self.promoCards = promoCardsData
      } else {
        self.allPromoCards = promoCardsData
      }
    }

    const checkPromoCard = flow(function* (code: string, noSnackbar = false) {
      try {
        const payload = {
          code
        }
        const data = yield Api.checkDepositCode(payload)
        return data?.msg?.response?.data?.[0]
      } catch (error) {
        if (error.message.includes('The ticket is available exclusively')) {
          !noSnackbar && self.rootStore.ToasterStore.showSnackbar(
            { status: SNACKBAR_STATUS.ERROR, error: 'The tournament deposit code is valid only for the first entry in a specific tournament.' || translate('accountApi.checkDepositCodeFailed') },
            { translate: false })
        } else {
          !noSnackbar && self.rootStore.ToasterStore.showSnackbar(
            { status: SNACKBAR_STATUS.ERROR, error: error?.message || translate('accountApi.checkDepositCodeFailed') },
            { translate: false }
          )
        }
      }
    })

    /**
     * @param withAuth = true, means authorization header will be sent along with request
     * @default withAuth set to true, by default it will return user specific promo codes
     * withAuth = false, means get all promo codes irrespective of logged in user
     * */
    const getPromoCodes = flow(function* (screenId: string, codeType: string, withAuth = false) {
      try {
        const payload = {
          params: [
            { key: 'code_type', value: codeType },
          ],
          withAuth,
        }
        self.isPromoCodesLoading = true
        const data = yield Api.getPromoCards(payload)
        updatePromoCards(data.msg?.cardsList || [], codeType)
        self.isPromoCodesLoading = false
      } catch (error) {
        self.isPromoCodesLoading = false
        self.rootStore.onApiError({ error, defaultError: 'getPromoCodesFailed', sentryLogText: 'getPromoCards' })
      }
    })
    return { getPromoCodes, checkPromoCard }
  })
