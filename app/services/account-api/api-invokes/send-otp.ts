import ApiService from '../network/api-service'
import { BaseApiHandler, APIResult } from '../network/api-types'

import { API_PATH } from '../network/api-constants'
import { config } from '@config'

export class SendOTP implements BaseApiHandler {
  async invoke(payload): Promise<APIResult> {
    const result = await ApiService.getInstance().post(
      API_PATH.SEND_OTP,
      payload,
      config.ACCOUNT_API,
    )
    // console.log("in send otp: ", result)
    const { data = {}, kind = '' } = result
    return { kind, msg: data }
  }
}
