import ApiService from '../network/api-service'
import { APIResult, BaseApiHandler } from '../network/api-types'
import { API_OK, API_PATH } from '../network/api-constants'
import { config } from '@config'

export class GetSchoolCourses implements BaseApiHandler {
  /**
   * Function to invoke PUT API to change the password status
   * @param
   */
  async invoke(): Promise<APIResult> {
    // TODO: define request type.
    const result = await ApiService.getInstance().get(API_PATH.SCHOOL_COURSES_LIST, {
      baseURL: config.SCHOOL_API,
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
    const responseObj: any = {
      courses: []
    }
    if (typeof response !== 'string') {
      responseObj.courses = response.data.filter(item => item.videoCount !== 0)
    }
    return responseObj
  }

}
