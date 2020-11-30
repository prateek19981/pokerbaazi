import ApiService from '../network/api-service'
import { BaseApiHandler, APIResult } from '../network/api-types'
import { getQueryString } from '@utils'

import { API_PATH, API_ENDPOINTS } from '../network/api-constants'

export class GetPokerBreakData implements BaseApiHandler {
  /**
   * Function to invoke GET API to fetch poker break data
   */
  async invoke(): Promise<APIResult> {
    const params = [{ key: 'poker_break', value: '1' }]
    const queryString = getQueryString(params)

    const result = await ApiService.getInstance().get(
      `${API_PATH.RETRIEVE_POKER_BREAK}?${queryString}`,
      API_ENDPOINTS.PB_API_ENDPOINT,
      this.transformResponse,
    )
    const { data = {}, kind = '' } = result
    return { kind, msg: data }
  }

  /** func to transform account-api-invokes response */
  transformResponse = ({ response }) => {
    const { data } = response
    const { poker_break: pokerBreakOptionList } = data

    return { pokerBreakOptionList }
  }
}
