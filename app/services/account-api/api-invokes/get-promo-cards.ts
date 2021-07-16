import ApiService from '../network/api-service'
import { BaseApiHandler, DefaultResult } from '../network/api-types'
import { get } from 'lodash'
import { getQueryString } from '@utils'

import { API_PATH } from '../network/api-constants'

const FEATURED_PROMO_CARD = 'feature'
const SORT_ORDER = ['MY OFFER', 'FEATURED', 'SPECIAL', '']

export class GetPromoCards implements BaseApiHandler {
  /**
   * Function to invoke GET API to fetch promo cards
   * @param data
   */
  async invoke(payload: any): Promise<DefaultResult> {
    const { withAuth, params } = payload
    const queryString = getQueryString(params)
    const response = await ApiService.getInstance().get(
      `${API_PATH.RETRIEVE_DEPOSIT_CODE}?${queryString}`, {
        transformResponse: this.transformResponse,
        transformRequest: (data, headers) => this.transformRequest(data, headers, withAuth),
      })
    return { kind: response.kind, msg: response.data }
  }

  transformResponse = (res) => {
    const cards = get(res, ['response', 'data', 'list'], [])
    if (!cards.length) {
      return cards
    }
    const cardsList = []
    cards.forEach((card) => {
      const {
        code = '',
        coin_criteria: coinCriteria = 0,
        coupon_tag: couponTag = '',
        desc: description = '',
        expire_on: expireOn = '',
        min_deposit: minDeposit = 0,
        tournament_name: tournamentName = '',
      } = card
      const promoCard = {
        description,
        id: code,
        isApplied: false,
        isExpired: false,
        isFeatured: couponTag.toLowerCase() === FEATURED_PROMO_CARD,
        code,
        coinCriteria,
        couponTag,
        expireOn,
        minDeposit,
        tournamentName,
      }
      cardsList.push(promoCard)
    })

    cardsList.sort((a, b) => (SORT_ORDER.indexOf(a.couponTag) > SORT_ORDER.indexOf(b.couponTag) ? 1 : -1))

    return { cardsList }
  }

  transformRequest = (data, headers, withAuth) => {
    if (!withAuth) {
      delete headers.common.Authorization
    }
    return data
  }
}
