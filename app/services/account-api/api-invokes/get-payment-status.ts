import ApiService from '../network/api-service'
import { BaseApiHandler, APIResult } from '../network/api-types'
import { getQueryString } from '@utils'
import { config } from '@config'
import { API_PATH } from '../network/api-constants'

export class GetPaymentStatus implements BaseApiHandler {
  /**
   * Function to invoke GET API to fetch payment status
   */
  async invoke(params): Promise<APIResult> {
    const queryString = getQueryString(params)
    const result = await ApiService.getInstance().get(`${API_PATH.RETRIEVE_PAYMENT_STATUS}?${queryString}`, {
      baseURL: config.TRANSACTION_API,
      transformResponse: this.transformResponse
    })
    const { data = {}, kind = '' } = result
    return { kind, msg: data }
  }

  /** func to transform account-api-invokes response */
  transformResponse = ({ response }) => {
    const { data } = response
    const result = {
      amount: data.amount,
      totalAmount: data.total_amount_with_bonus,
      createdDate: data.created_date,
      depositCode: data.deposit_code,
      depositCodeDesc: data.deposit_code_description,
      paymentStatus: data.status,
      txnid: data.txnid,
      updatedDate: data.updated_date,
      tickets: data.deposit_code_offers?.tickets || [],
      rcb: data.deposit_code_offers?.rcb || []
    }
    return result
  }
}
