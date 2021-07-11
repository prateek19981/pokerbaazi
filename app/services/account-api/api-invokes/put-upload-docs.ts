import { BaseApiHandler, APIResult, ObjectInterface } from '../network/api-types'

export class PutUploadDocs implements BaseApiHandler {
  /**
   * Function to invoke PUT account-api-invokes to put images
   */
  async invoke(payload: ObjectInterface): Promise<APIResult> {
    const baseURL = payload.uploadUrl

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
