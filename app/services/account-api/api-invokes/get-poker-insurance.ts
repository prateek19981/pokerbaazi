import ApiService from '../network/api-service'
import { BaseApiHandler, DefaultResult } from '../network/api-types'

import { API_PATH } from '../network/api-constants'

export class GetPokerInsurance implements BaseApiHandler {
  /**
   * Function to invoke GET API to fetch step progress
   */
  async invoke(): Promise<DefaultResult> {
    const result = await ApiService.getInstance().get(`${API_PATH.GET_POKER_INSURANCE}`)
    const { data = {}, kind = '' } = result
    return { kind, msg: data }
  }
}
