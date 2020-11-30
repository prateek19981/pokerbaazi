import ApiService from '../network/api-service'
import { BaseApiHandler, DefaultResult } from '../network/api-types'

import { API_PATH, API_OK } from '../network/api-constants'

export class VerifyOtp implements BaseApiHandler {
  /**
   * Function to invoke GET API to fetch cashier balances
   * @param otp
   */
  async invoke(otp: string): Promise<DefaultResult> {
    const result = await ApiService.getInstance().put(`${API_PATH.CASHIER_BALANCES}`, { otp })
    const { data = {}, kind = '' } = result

    if (kind === API_OK) {
      return { kind, msg: data }
    } else {
      throw new Error(result)
    }
  }
}
