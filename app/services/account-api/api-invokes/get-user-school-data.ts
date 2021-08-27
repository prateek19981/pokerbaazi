import ApiService from '../network/api-service'
import { BaseApiHandler, DefaultResult } from '../network/api-types'

import { API_OK, API_PATH } from '../network/api-constants'
import { getQueryString } from '@utils'

export class GetUserSchoolData implements BaseApiHandler {
  /**
   * Function to invoke GET API to fetch my rewards
   * @param params
   */
  async invoke(): Promise<DefaultResult> {
    // const queryString = getQueryString(params)
    const result = await ApiService.getInstance().get(API_PATH.RETRIEVE_SCHOOL_DATA, {
      baseURL: 'https://1e4mn8zv0j.execute-api.ap-south-1.amazonaws.com/dev/v1',
    })

    const { data = {}, kind = '' } = result
    if (kind === API_OK) {
      return { kind, msg: data }
    } else {
      throw new Error(result)
    }
  }
}
