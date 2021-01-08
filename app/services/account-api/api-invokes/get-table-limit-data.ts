import ApiService from '../network/api-service'
import { BaseApiHandler, APIResult } from '../network/api-types'

import { API_PATH } from '../network/api-constants'
import { getQueryString } from '@utils'
import { config } from '@config'

export class GetTableLimitData implements BaseApiHandler {
  /**
   * Function to invoke GET API to fetch ofc limit data
   */
  async invoke(): Promise<APIResult> {
    const params = [
      { key: 'cash_table_limit', value: '1' },
      { key: 'ofc_table_limit', value: '1' },
    ]
    const queryString = getQueryString(params)
    const result = await ApiService.getInstance().get(
      `${API_PATH.RETRIEVE_TABLE_LIMIT_DATA}?${queryString}`,
      config.ACCOUNT_API,
      this.transformResponse,
      undefined,
    )
    const { data = {}, kind = '' } = result
    return { kind, msg: data }
  }

  /** func to transform account-api-invokes response */
  transformResponse = ({ response }) => {
    const { data } = response

    const {
      options: cashLimitOptions,
      selected_option: cashLimitSelectedOption,
      updated_date: cashUpdatedDate,
    } = data.cash_table_limit || {}
    const {
      options: ofcLimitOptions,
      selected_option: ofcLimitSelectedOption,
      updated_date: ofcUpdatedDate,
    } = data.ofc_table_limit || {}

    const cashTableLimit = {
      options: cashLimitOptions,
      defaultOption: cashLimitSelectedOption,
      updatedDate: cashUpdatedDate,
    }
    const ofcTableLimit = {
      options: ofcLimitOptions,
      defaultOption: ofcLimitSelectedOption,
      updatedDate: ofcUpdatedDate,
    }
    return { cashTableLimit, ofcTableLimit }
  }
}
