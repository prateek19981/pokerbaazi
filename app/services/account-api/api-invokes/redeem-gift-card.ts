import ApiService from '../network/api-service'
import { BaseApiHandler, DefaultResult } from '../network/api-types'

import { API_PATH } from '../network/api-constants'
import { config } from '@config'

export class RedeemGiftCard implements BaseApiHandler {
  async invoke(payload): Promise<DefaultResult> {
    const result = await ApiService.getInstance().post(API_PATH.REDEEM_GIFT_CARD, payload, {
      baseURL: config.TRANSACTION_API,
      transformResponse: this.transformResponse
    })
    const { data = {}, kind = '' } = result
    return { kind, msg: data }
  }

  transformResponse = ({ response }) => {
    const { data } = response
    return {
      status: data.status,
      txnId: data.txnid,
      bonusAmount: data.bonus_amount,
      createdDate: data.created_date,
      updatedDate: data.updated_date,
      voucherCode: data.voucher_code,
      voucherCodeDescription: data.voucher_code_description,
      tickets:
        data.voucher_code_offers?.tickets.map((ticket) => {
          return {
            name: ticket.name,
            startDate: ticket.start_date,
          }
        }) || [],
      bonusStatus: data.bonus_status || '',
      releaseDocument: data.release_document || '',
      aadharDigilockerUrl: data.digilocker_url || '',
      releaseMessage: data.release_message || '',
      userSelectedState: data?.state_data?.state_name || '',
      digiLockerUrlError: data?.digilocker_url_error || ''
    }
  };
}
