import ApiService from '../network/api-service'
import { APIResult, BaseApiHandler } from '../network/api-types'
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
      transformResponse: this.transformResponse,
    })

    const { data = {}, kind = '' } = result
    return { kind, msg: data }
  }

  /** func to transform account-api-invokes response */
  transformResponse = ({ response }) => {
    const { data } = response
    const tickets = (data.deposit_code_offers?.tickets || []).map((ticket) => {
      return { name: ticket.name, startDate: ticket.start_date, serverId: ticket.serverId, serverUrl: ticket.serverUrl, tourneyId: ticket.tourneyId }
    })

    return {
      amount: data.amount,
      totalAmount: +data.total_amount_with_bonus || 0,
      createdDate: data.created_date ? data.created_date : '',
      depositCode: data.deposit_code ? data.deposit_code : '',
      depositCodeDesc: data.deposit_code_description ? data.deposit_code_description : '',
      // paymentStatus: data.status,
      paymentStatus: 'Success',
      txnid: data.txnid,
      updatedDate: data.updated_date,
      tickets: tickets || [],
      rcb: data.deposit_code_offers?.rcb || '',
      fppBonus: +(data.deposit_code_offers?.fpp_bonus || 0),
      bonusStatus: data.bonus_status || '',
      releaseDocument: data.release_document || '',
      aadharDigilockerUrl: data.digilocker_url || '',
      releaseMessage: data?.release_message || '',
      userSelectedState: data?.state_data?.state_name || '',
      digiLockerUrlError: data?.digilocker_url_error || '',
    }
  }
}
