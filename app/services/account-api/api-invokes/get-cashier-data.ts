import ApiService from '../network/api-service'
import { BaseApiHandler, DefaultResult } from '../network/api-types'

import { API_PATH } from '../network/api-constants'

export class GetCashierData implements BaseApiHandler {
  /**
   * Function to invoke GET API to fetch cashier screen related data
   */
  async invoke(params): Promise<DefaultResult> {
    const queryString = params.map((key) => {
      return `'${key}'`
    })
    const result = await ApiService.getInstance().get(`${API_PATH.RETRIEVE_CASHIER_DATA}?info_params=[${queryString}]`)
    const { data = {}, kind = '' } = result
    return { kind, msg: data }
  }
}
