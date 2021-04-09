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

    // const formData = new FormData()
    // formData.append('image', payload.uri)
    //
    // const result = await axios.put(baseURL, formData, {
    //   headers: {
    //     'Content-Type': 'multipart/form-data'
    //   }
    // })

    const response = await fetch(payload.uri)
    const imgBlob = await response.blob()

    const result = await fetch(baseURL, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/octet-stream',
      },
      body: imgBlob
    })

    if (result.status === 200) {
      return { kind: 'ok', msg: { data: {} } }
    } else {
      throw new Error('S3 upload failed')
    }
  }
}
