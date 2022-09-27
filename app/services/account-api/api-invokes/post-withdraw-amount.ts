/* eslint-disable camelcase */

import ApiService from '../network/api-service'
import { get } from 'lodash'
import { config } from '@config'
import { APIResult, BaseApiHandler, ObjectInterface } from '../network/api-types'

import { API_OK, API_PATH } from '../network/api-constants'

export class PostWithdrawAmount implements BaseApiHandler {
  /**
   * Function to invoke PUT account-api-invokes to put deposit limit data
   */
  async invoke(payload: ObjectInterface): Promise<APIResult> {
    const result = await ApiService.getInstance().post(API_PATH.CHANGE_WITHDRAW_CHECK, payload, {
      baseURL: config.TRANSACTION_API,
      transformResponse: this.transformResponse
    })
    const { kind = '', data = {} } = result
    if (kind === API_OK) {
      return { kind, msg: data }
    } else {
      throw new Error(result)
    }
  }

  transformResponse = (result) => {
    if (typeof result === 'string' || result instanceof String) {
      result = JSON.parse(`${result}`)
    }
    const data = get(result, ['response', 'data'], {})
    return {
      tdsRequired: data.tds_requied || false,
      amount: data.amount || 0,
      taxableAmount: data.taxable_amount || 0,
      nonTaxableAmount: data.non_taxable_amount || 0,
      tds: data.tds,
      fee: data.fee || 0,
      feeApplicableAmount: data.fee_applicable_amount || 0
    }
  }
}
