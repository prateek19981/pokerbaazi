import ApiService from '../network/api-service'
import { BaseApiHandler, DefaultResult } from '../network/api-types'

import { API_PATH } from '../network/api-constants'

export class GetFantasyGameUrl implements BaseApiHandler {
  /**
   * Function to invoke GET API to fetch fantasy game url
   */
  async invoke(): Promise<DefaultResult> {
    const result = await ApiService.getInstance().get(`${API_PATH.FANTASY_GAME_LOGIN}`, {
      transformResponse: this.transformResponse
    })
    const { data = {}, kind = '' } = result
    return { kind, msg: data }
  }

  transformResponse = (response) => {
    // response = d
    if (response?.response?.data) {
      const { user_id: userId, access_token: accessToken, url } = response.response.data
      return { userId, accessToken, url }
    }
    return response
  }
}
