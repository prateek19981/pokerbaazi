import ApiService from '../network/api-service'
import { APIResult, BaseApiHandler, DefaultResult } from '../network/api-types'

import { API_OK, API_PATH } from '../network/api-constants'
import { config } from '@config'
import { getQueryString } from '@utils'

export class GetSchoolHomeScreen implements BaseApiHandler {
  /**
   * Function to invoke PUT API to change the password status
   * @param
   */
  async invoke(): Promise<APIResult> {
    // TODO: define request type.
    const result = await ApiService.getInstance().get(API_PATH.SCHOOL_HOME_SCREEN, {
      baseURL: 'https://1e4mn8zv0j.execute-api.ap-south-1.amazonaws.com/dev/v1',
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
    const responseObj = {}
    if (typeof response === 'string') {
      responseObj['homeScreen'] = []
    } else {
      responseObj['homeScreen'] = response
    }
    return responseObj
  }
}
