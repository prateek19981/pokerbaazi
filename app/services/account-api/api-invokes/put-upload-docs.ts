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
    formData.append('image', payload.uri)

    const result = await axios.put(baseURL, formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    })

    if (result.status === 200) {
      return { kind: 'ok', msg: { data: {} } }
    } else {
      throw new Error('S3 upload failed')
    }
  }
}
