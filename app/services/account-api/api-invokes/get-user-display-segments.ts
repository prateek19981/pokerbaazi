import ApiService from '../network/api-service'
import { BaseApiHandler, DefaultResult } from '../network/api-types'

import { API_OK, API_PATH } from '../network/api-constants'
import { config } from '@config'

export class GetUserDisplaySegments implements BaseApiHandler {
  /**
   * Function to invoke GET API to fetch user display segments
   */
  async invoke(): Promise<DefaultResult> {
    const result = await ApiService.getInstance().get(API_PATH.USER_DISPLAY_SEGMENTS, {
      baseURL: config.ACCOUNT_API,
      transformResponse: this.transformResponse
    })

    const { data = {}, kind = '' } = result

    if (kind === API_OK) {
      return { kind, msg: data }
    } else {
      throw new Error(result)
    }
  }

  transformResponse = ({ response }) => {
    const result = { displaySegments: [] }
    if (response?.data) {
      response.data.forEach(segment => {
        result.displaySegments.push({
          segmentKey: segment.SEGMENT_KEY,
          segmentName: segment.SEGMENT_NAME,
        })
      })
    }
    return result
  }
}
