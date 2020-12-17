import { BaseApiHandler, APIResult } from '../network/api-types'
import ApiService from '../network/api-service'
import { getQueryString } from '@utils'

import { API_PATH, API_OK, API_ENDPOINTS } from '../network/api-constants'

export class GetLeaderBoard implements BaseApiHandler {
  /**
   * Function to invoke GET API to fetch step progress
   * @param params
   */
  async invoke(params: []): Promise<APIResult> {
    // TODO: define request type.
    const queryString = getQueryString(params)
    // console.log('fullpath', `${API_PATH.RETRIEVE_LEADERBOARD}?${queryString}`)
    const result = await ApiService.getInstance().get(
      `${API_PATH.RETRIEVE_LEADERBOARD}?${queryString}`,
      API_ENDPOINTS.PB_API_ENDPOINT,
    )

    const { data = {}, kind = '' } = result
    if (kind === API_OK) {
      return { kind, msg: data }
    } else {
      throw new Error(result)
    }
  }
}
