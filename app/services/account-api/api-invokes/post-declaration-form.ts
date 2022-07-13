import ApiService from '../network/api-service'
import { APIResult, BaseApiHandler } from '../network/api-types'

import { API_PATH } from '../network/api-constants'

export class PostDeclarationForm implements BaseApiHandler {
  /**
   * Function to invoke PUT account-api-invokes to put deposit limit data
   */
  async invoke(payload): Promise<APIResult> {
    const { fileName, imageUri } = payload

    const result = await ApiService.getInstance().post(API_PATH.POST_DECLARATION_FORM, { file_name: fileName })
    const uploadUrl = result?.data?.response?.data?.upload_url
    if (uploadUrl) {
      const response = await fetch(imageUri)
      const imageBlob = await response.blob()

      const result = await fetch(uploadUrl, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/octet-stream',
        },
        body: imageBlob
      })
      if (result.status === 200) {
        return { kind: 'ok', msg: { data: {} } }
      } else {
      }
    }
    throw new Error('S3 upload failed')

  }
}
