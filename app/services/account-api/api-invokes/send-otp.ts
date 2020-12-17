import ApiService from '../network/api-service'
import { BaseApiHandler, APIResult } from '../network/api-types'

import { API_PATH, API_ENDPOINTS } from '../network/api-constants'

export class SendOTP implements BaseApiHandler {
  async invoke(payload): Promise<APIResult> {
    const result = await ApiService.getInstance().post(
      API_PATH.SEND_OTP,
      payload,
      API_ENDPOINTS.PB_API_ENDPOINT,
    )
    // console.log("in send otp: ", result)
    const { data = {}, kind = '' } = result
    return { kind, msg: data }
  }
}
