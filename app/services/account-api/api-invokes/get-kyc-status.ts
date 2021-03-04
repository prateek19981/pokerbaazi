/* eslint-disable camelcase */
import ApiService from '../network/api-service'
import { BaseApiHandler, DefaultResult } from '../network/api-types'

import { API_PATH } from '../network/api-constants'

export class GetKycStatus implements BaseApiHandler {
  /**
   * Function to invoke GET API to fetch KYC status
   */
  async invoke(): Promise<DefaultResult> {
    const result = await ApiService.getInstance().get(API_PATH.RETRIEVE_KYC_STATUS, {
      transformResponse: this.transformResponse
    })
    const { data = {}, kind = '' } = result
    return { kind, msg: data }
  }

  transformResponse = (result) => {
    if (result?.status === 'fail') return result
    const {
      remaining_steps: kycRemainingStep,
      status: kycStepStatus,
      message
    } = result.response?.data[0]

    const resultantObject = {
      kycRemainingStep, kycStepStatus, message
    }
    return { ...resultantObject }
  }
}
