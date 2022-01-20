import ApiService from '../network/api-service'
import { BaseApiHandler, DefaultResult } from '../network/api-types'

import { API_PATH } from '../network/api-constants'
import { getQueryString } from '@utils'
import { config } from '@config'

export class GetPokerSchoolLastSeenCourseComponent implements BaseApiHandler {
  /**
   * Function to invoke GET API to fetch last seen course component
   */
  async invoke(): Promise<DefaultResult> {
    const result = await ApiService.getInstance().get(API_PATH.RETRIEVE_LAST_SEEN_COURSE_COMPONENT, {
      baseURL: config.SCHOOL_API,
      transformResponse: this.transformResponse
    })
    const { data = {}, kind = '' } = result
    return { kind, msg: data }
  }

  transformResponse(response) {
    const responseObj: any = {
      lastSeenCourses: []
    }
    if (response.data[0]) {
      responseObj.lastSeenCourses = response.data
    }
    return responseObj
  }
}
