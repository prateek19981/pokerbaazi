import ApiService from '../network/api-service'
import { APIResult, BaseApiHandler } from '../network/api-types'

import { API_PATH } from '../network/api-constants'

export class PostPokerBreakOTPVerify implements BaseApiHandler {
  /**
   * Function to invoke GET API to verify poker break otp verify
   */
  async invoke(payload): Promise<APIResult> {
    const result = await ApiService.getInstance().post(API_PATH.VERIFY_OTP_POKER_BREAK, payload)
    const { data = {}, kind = '' } = result
    return { kind, msg: data }
  }
}
