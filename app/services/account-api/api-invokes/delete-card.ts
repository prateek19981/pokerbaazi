import ApiService from '../network/api-service'
import { BaseApiHandler, DefaultResult, User } from '../network/api-types'

import { API_PATH } from '../network/api-constants'
import { config } from '@config'
export class DeleteCard implements BaseApiHandler {
  /**
   * Function to Delete debit card
   */
  async invoke(payload): Promise<DefaultResult> {
    const result = await ApiService.getInstance().delete(config.TRANSACTION_API + API_PATH.DELETE_DEBIT_CARD, payload)
    const { data = {}, kind = '' } = result
    return { kind, msg: data }
  }
}
