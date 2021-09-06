import ApiService from '../network/api-service'
import { APIResult, BaseApiHandler, DefaultResult } from '../network/api-types'
import { API_OK, API_PATH } from '../network/api-constants'

export class GetSchoolFeeds implements BaseApiHandler {
  /**
   * Function to invoke PUT API to change the password status
   * @param
   */
  async invoke(): Promise<APIResult> {
    // TODO: define request type.
    const result = await ApiService.getInstance().get(API_PATH.SCHOOL_FEEDS_DETAILS, {
      baseURL: 'https://22k6rrmqo0.execute-api.ap-south-1.amazonaws.com/dev/v1',
      transformResponse: this.transformResponse
    })
    const { data = {}, kind = '' } = result
    if (kind === API_OK) {
      return { kind, msg: data }
    } else {
      throw new Error(result)
    }
  }

  transformResponse(response) {
    const responseObj = {
      feeds: []
    }
    if (typeof response !== 'string') {
      responseObj.feeds = response.data
    }
    return responseObj
  }
}
