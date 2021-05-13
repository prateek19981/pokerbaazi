import ApiService from '../network/api-service'
import { BaseApiHandler, DefaultResult } from '../network/api-types'

import { API_PATH } from '../network/api-constants'
import { getQueryString } from '@utils'

export class GetAppBanner implements BaseApiHandler {
  /**
   * Function to invoke GET API to fetch app banner
   */
  async invoke(payload): Promise<DefaultResult> {
    const queryParams = getQueryString(payload)
    const result = await ApiService.getInstance().get(`${API_PATH.RETRIEVE_APP_BANNER}?${queryParams}`)

    const { data = [], kind = '' } = result
    return { kind, msg: data.response.data }
  }
}
