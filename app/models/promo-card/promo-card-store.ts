import { types, flow } from 'mobx-state-tree'

import { PromoCard } from './promo-card'

import { Api } from '../../services/account-api/network/api'
import { SnackbarModel, SnackbarStatusEnum } from '../constants'
const PROMO_CARD_IN_ONE_PAGE = 3
const CURRENT_PAGE_NUMBER = 0

const PromoCardStore = types
  .model('PromoCardStore', {
    appliedPromoCode: types.string,
    currentPage: types.number,
    numberOfPages: types.number,
    promoCards: types.array(PromoCard),
    snackbars: types.map(SnackbarModel),
  })
  .volatile(() => ({
    isPromoCodesLoading: false,
    isAllPromoCodesLoading: false,
  }))
  .actions((self) => {

    const updatePromoCards = (promoCardsData) => {
      console.log(promoCardsData)
      self.numberOfPages = Math.ceil(promoCardsData.length / PROMO_CARD_IN_ONE_PAGE)
      self.currentPage = CURRENT_PAGE_NUMBER
      self.promoCards = promoCardsData
    }

    const getPromoCodes = flow(function* (screenId: string) {
      try {
        self.isPromoCodesLoading = true
        self.snackbars.put({ id: screenId, status: SnackbarStatusEnum.PENDING, error: '' })
        const data = yield Api.getPromoCards()
        updatePromoCards(data.msg)
        self.isPromoCodesLoading = false
        self.snackbars.put({ id: screenId, status: SnackbarStatusEnum.DONE, error: '' })
      } catch (error) {
        self.isPromoCodesLoading = false
        self.snackbars.put({ id: screenId, status: SnackbarStatusEnum.ERROR, error: 'accountApi.getPromoCodesFailed' })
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
        self.isAllPromoCodesLoading = false
        self.snackbars.put({ id: screenId, status: SnackbarStatusEnum.ERROR, error: 'accountApi.getAllPromoCodesFailed' })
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

    return { getPromoCodes, getAllPromoCodes, updateAppliedPromoCode, updateCurrentPageNumber, clearRequests, removeRequest }
  })

export default PromoCardStore
