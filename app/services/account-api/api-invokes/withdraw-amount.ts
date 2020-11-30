/* eslint-disable camelcase */

import ApiService from '../network/api-service'

import { BaseApiHandler, APIResult, ObjectInterface } from '../network/api-types'

import { API_PATH, API_OK, API_ENDPOINTS } from '../network/api-constants'

export class WithdrawAmount implements BaseApiHandler {
  /**
   * Function to invoke POST account-api-invokes to withdraw money
   */
  async invoke(payload: ObjectInterface): Promise<APIResult> {
    const result = await ApiService.getInstance().post(
      API_PATH.WITHDRAW_AMOUNT,
      payload,
      API_ENDPOINTS.PB_API_ENDPOINT,
    )
    const { kind = '', data = {} } = result
    if (kind === API_OK) {
      return { kind, msg: data }
    } else {
      throw new Error(result)
    }
  }
}
