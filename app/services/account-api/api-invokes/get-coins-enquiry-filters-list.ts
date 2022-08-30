import ApiService from '../network/api-service'
import { BaseApiHandler, DefaultResult } from '../network/api-types'

import { API_PATH } from '../network/api-constants'

export class GetCoinsEnquiryFiltersList implements BaseApiHandler {
  /**
   * Function to invoke GET API to fetch cashier screen related data
   */
  async invoke(): Promise<DefaultResult> {
    const result = await ApiService.getInstance().get(API_PATH.GET_COIN_SUMMARY_BB_LIST,
      {
        transformResponse: this.transformResponse
      }
    )
    const { data = {}, kind = '' } = result
    return { kind, msg: data }
  }

  /** func to transform account-api-invokes response */
  transformResponse = ({ response }) => {
    if (response.data) {

      const bigBlinds: any = {}
      response.data.stakes.forEach(item => { bigBlinds[item.big_blind] = true })
      const bbList = Object.keys(bigBlinds).sort((bb1, bb2) => Number(bb1) - Number(bb2))
      return { stakes: bbList }

    } else {
      return { stakes: [] }
    }
  }
}
