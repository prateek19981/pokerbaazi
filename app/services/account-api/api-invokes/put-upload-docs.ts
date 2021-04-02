import ApiService from '../network/api-service'
import { BaseApiHandler, APIResult, ObjectInterface } from '../network/api-types'

import { API_PATH, API_OK } from '../network/api-constants'
import axios from 'axios'

export class PutUploadDocs implements BaseApiHandler {
  /**
   * Function to invoke PUT account-api-invokes to put images
   */
  async invoke(payload: ObjectInterface): Promise<APIResult> {
    const baseURL = payload.uploadUrl
    delete payload.uploadUrl

    const formData = new FormData()
    formData.append('image', payload)

    const result = await axios.put(baseURL, formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    })


    return null
    // const { data = {}, kind = '' } = result

    // if (kind === API_OK) {
    //   return { kind, msg: data }
    // } else {
    //   throw new Error(result)
    // }
  }

  // transformRequest(data, headers) {
  //   delete headers.common
  //   headers.common['Content-Type'] = 'multipart/form-data'
  //   return data
  // }
}
