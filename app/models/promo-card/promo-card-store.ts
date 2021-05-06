import { types, flow } from 'mobx-state-tree'

import { PromoCard } from './promo-card'

import { Api } from '../../services/account-api/network/api'
import { SnackbarModel, SnackbarStatusEnum } from '../constants'
import { Sentry } from '@services'

const PROMO_CARD_IN_ONE_PAGE = 3
const CURRENT_PAGE_NUMBER = 0

const PromoCardStore = types
  .model('PromoCardStore', {
    appliedPromoCode: types.string,
    currentPage: types.number,
    numberOfPages: types.number,
    promoCards: types.array(PromoCard),
    allPromoCards: types.array(PromoCard),
    snackbars: types.map(SnackbarModel),
  })
  .volatile(() => ({
    isPromoCodesLoading: true,
    // isAllPromoCodesLoading: true,
  }))
  .actions((self) => {

    const updatePromoCards = (promoCardsData, codeType) => {
      // console.log(promoCardsData)
      const data = { ...promoCardsData }
      delete data.status
      // console.log('promocards', data)
      self.numberOfPages = Math.ceil(promoCardsData.length / PROMO_CARD_IN_ONE_PAGE)
      self.currentPage = CURRENT_PAGE_NUMBER
      // self.promoCards = promoCardsData
      // const newData: any = promoCardsData.map((item) => PromoCard.create(item))

      const newData: any = Object.keys(data).map(key => {
        return PromoCard.create(data[key])
      })
      if (codeType === 'my_offers') {
        self.promoCards = newData

      } else {
        self.allPromoCards = newData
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
        self.snackbars.put({ id: screenId, status: SnackbarStatusEnum.PENDING, error: '' })
        const data = yield Api.getPromoCards(payload)
        // updatePromoCards(data.msg)
        updatePromoCards(data.msg, codeType)
        self.isPromoCodesLoading = false
        self.snackbars.put({ id: screenId, status: SnackbarStatusEnum.DONE, error: '' })
      } catch (error) {
        const snackbarData = { id: screenId, status: SnackbarStatusEnum.ERROR, error: 'accountApi.getPromoCodesFailed' }
        self.isPromoCodesLoading = false
        Sentry.log(`Get error in promo code: ${JSON.stringify({ error: snackbarData })}`)
        self.snackbars.put(snackbarData)
        // console.log('account-api-invokes.getPromoCodes.failed')
      }
    })

    // TODO: need to remove
    const updateAllPromoCards = (promoCards) => {
      self.promoCards = promoCards
    }

    const getAllPromoCodes = flow(function* (screenId: string) {
      try {
        self.isAllPromoCodesLoading = true
        self.snackbars.put({ id: screenId, status: SnackbarStatusEnum.PENDING, error: '' })
        const data = yield Api.getAllPromoCards()
        updateAllPromoCards(data.msg)
        self.isAllPromoCodesLoading = false
        self.snackbars.put({ id: screenId, status: SnackbarStatusEnum.DONE, error: '' })
      } catch (error) {
        const snackbarData = {
          id: screenId,
          status: SnackbarStatusEnum.ERROR,
          error: 'accountApi.getAllPromoCodesFailed',
        }
        self.isAllPromoCodesLoading = false
        Sentry.log(`Get all promo codes: ${JSON.stringify({ error: snackbarData })}`)
        self.snackbars.put(snackbarData)
        // console.log('account-api-invokes.getAllPromoCodes.failed')
      }
    })

    const updateCurrentPageNumber = (pageNumber = 0) => {
      self.currentPage = pageNumber - 1
    }

    const updateAppliedPromoCode = (promoCode = '') => {
      self.appliedPromoCode = promoCode
      let appliedPromoCardIndex = 0
      self.promoCards.forEach((promoCodeObj, index) => {
        if (promoCodeObj.id === promoCode) {
          promoCodeObj.updateAppliedStatus(true)
          appliedPromoCardIndex = index + 1
        } else {
          promoCodeObj.updateAppliedStatus(false)
        }
      })

      updateCurrentPageNumber(Math.ceil(appliedPromoCardIndex / PROMO_CARD_IN_ONE_PAGE))
    }

    const clearRequests = () => {
      self.snackbars.clear()
    }

    const removeRequest = (id: string) => {
      self.snackbars.delete(id)
    }

    return {
      getPromoCodes,
      getAllPromoCodes,
      updateAppliedPromoCode,
      updateCurrentPageNumber,
      clearRequests,
      removeRequest,
    }
  })

export default PromoCardStore
