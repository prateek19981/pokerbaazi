import ApiService from '../network/api-service'
import { BaseApiHandler, DefaultResult } from '../network/api-types'

import { getQueryString } from '@utils'
import { API_PATH } from '../network/api-constants'

export class GetTicketOffers implements BaseApiHandler {
  /**
   * Function to invoke GET API to fetch ticket and offers
   */
  async invoke(payload): Promise<DefaultResult> {
    const queryString = getQueryString(payload)
    const result = await ApiService.getInstance().get(`${API_PATH.TICKET_OFFERS_PATH}?financial_year=2021-22/2020-21`)
    const { data = {}, kind = '' } = result
    return { kind, msg: data }
  }
}
