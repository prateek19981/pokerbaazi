import ApiService from '../network/api-service'
import { BaseApiHandler, DefaultResult } from '../network/api-types'

import { API_PATH } from '../network/api-constants'

export class PostUploadDetails implements BaseApiHandler {
  /**
   * Function to invoke POST API to update user account details
   */
  async invoke(payload): Promise<DefaultResult> {
    const result = await ApiService.getInstance().post(API_PATH.RETRIEVE_FILE_UPLOAD_URLS, payload, {
      transformResponse: this.transformResponse
    })
    const { data = {}, kind = '' } = result
    return { kind, msg: data }
  }

  transformResponse({ response }) {
    const { front_url: frontUrl, back_url: backUrl } = response.data

    return { frontUrl, backUrl }
  }

}
