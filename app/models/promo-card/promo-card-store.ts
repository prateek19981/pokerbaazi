import { types, flow } from 'mobx-state-tree'
import { Api } from '../../services/account-api/network/api'
import { SNACKBAR_STATUS } from '@constants'
import { withRootStore } from '../../models/extensions/with-root-store'
import { Sentry } from '@services'

const couponTypeSortOrder = ['MY OFFER', 'FEATURED', 'SPECIAL', '']

const PromoCardStore = types
  .model('PromoCardStore', {})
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
          withAuth: withAuth,
        }
        self.isPromoCodesLoading = true
        self.rootStore.ToasterStore.showSnackbar({ id: screenId, status: SNACKBAR_STATUS.PENDING, error: '' })
        const data = yield Api.getPromoCards(payload)
        updatePromoCards(data.msg?.cardsList || [], codeType)
        self.isPromoCodesLoading = false
        self.rootStore.ToasterStore.showSnackbar({ id: screenId, status: SNACKBAR_STATUS.DONE, error: '' })
      } catch (error) {
        const snackbarData = { id: screenId, status: SNACKBAR_STATUS.ERROR, error: 'accountApi.getPromoCodesFailed' }
        self.isPromoCodesLoading = false
        Sentry.log(`Get error in promo code: ${{ error: snackbarData }}`)
        self.rootStore.ToasterStore.showSnackbar(snackbarData)
      }
    })
    return { getPromoCodes }
  })

export default PromoCardStore
