import ApiService from '../network/api-service'
import { BaseApiHandler, DefaultResult } from '../network/api-types'

import { API_PATH } from '../network/api-constants'

export class GetCoinSummaryBBList implements BaseApiHandler {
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
        const { data } = response
        const {stakes} = data
        const bbList = stakes.map(item => {
            return ({
                bigBlind: item.big_blind,
                status: item.status
            })
        })
        return {stakes: bbList}
    }
}

