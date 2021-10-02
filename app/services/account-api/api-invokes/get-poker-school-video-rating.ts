import ApiService from '../network/api-service'
import { BaseApiHandler, DefaultResult } from '../network/api-types'

import { API_PATH } from '../network/api-constants'
import { getQueryString } from '@utils'
import { config } from '@config'

export class GetPokerSchoolVideoRating implements BaseApiHandler {
  /**
   * Function to invoke GET API to fetch video ratings
   * @param params
   */
  async invoke(params: []): Promise<DefaultResult> {
    const queryString = getQueryString(params)
    const result = await ApiService.getInstance().get(`${API_PATH.RETRIEVE_VIDEO_RATING}?${queryString}`, {
      baseURL: config.SCHOOL_API,
      transformResponse: this.transformResponse
    })
    const { data = {}, kind = '' } = result
    return { kind, msg: data }
  }

  transformResponse(response) {
    const responseObj = {
      ratingsData: {
        individualRating: 0,
        globalRating: 0,
        videoId: ''
      }
    }
    if (typeof response !== 'string') {
      responseObj.ratingsData = response.data[0]
    }
    return responseObj
  }
}
