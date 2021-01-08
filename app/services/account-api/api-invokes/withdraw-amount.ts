/* eslint-disable camelcase */

import ApiService from '../network/api-service'

import { BaseApiHandler, APIResult, ObjectInterface } from '../network/api-types'

import { API_PATH, API_OK } from '../network/api-constants'
import { config } from '@config'

export class WithdrawAmount implements BaseApiHandler {
  /**
   * Function to invoke POST account-api-invokes to withdraw money
   */
  async invoke(payload: ObjectInterface): Promise<APIResult> {
    const result = await ApiService.getInstance().post(
      API_PATH.WITHDRAW_AMOUNT,
      payload,
      config.ACCOUNT_API,
    )
    const { kind = '', data = {} } = result
    if (kind === API_OK) {
      return { kind, msg: data }
    } else {
      throw new Error(result)
    }
  }
}
