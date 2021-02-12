/* eslint-disable camelcase */
import ApiService from '../network/api-service'
import { BaseApiHandler, DefaultResult } from '../network/api-types'

import { API_OK, API_PATH } from '../network/api-constants'

export class GetKycUrl implements BaseApiHandler {

  /**
   * Function to invoke GET API to fetch KYC status
   */
  async invoke() {
    const result = await ApiService.getInstance().get(API_PATH.RETRIEVE_KYC_URL)
    const { data = {}, kind = '' } = result
    return { kind, msg: data }
  }
}
