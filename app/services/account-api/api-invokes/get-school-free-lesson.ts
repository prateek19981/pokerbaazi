import ApiService from '../network/api-service'
import { APIResult, BaseApiHandler } from '../network/api-types'

import { API_OK, API_PATH } from '../network/api-constants'
import { config } from '@config'
import { getQueryString } from '@utils'
import { SchoolItemType } from '@constants'

export class GetSchoolFreeLessons implements BaseApiHandler {
  /**
   * Function to invoke PUT API to change the password status
   * @param
   */
  async invoke(params: []): Promise<APIResult> {
    // TODO: define request type.
    const queryString = getQueryString(params)
    const result = await ApiService.getInstance().get(`${API_PATH.SCHOOL_FREE_LESSONS}?${queryString}`, {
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
      freeLessons: []
    }
    if (typeof response !== 'string') {
      responseObj.freeLessons = response.data.map(video => {
        const videoId = video.videoURL.split('v=')[1]
        return { ...video, videoId, id: video.lessonId, type: SchoolItemType.VIDEO }
      })
    }
    return responseObj
  }
}
