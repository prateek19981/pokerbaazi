import ApiService from '../network/api-service'
import { BaseApiHandler, APIResult } from '../network/api-types'

import { API_PATH, API_OK } from '../network/api-constants'
import { config } from '@config'

export class GetZoomLobbyList implements BaseApiHandler {
  /**
   * Function to invoke GET API to fetch zoom game listing
   */
  async invoke(): Promise<APIResult> {
    const result = await ApiService.getInstance().get(`${API_PATH.ZOOM_GAME_LISTING}`, {
      baseURL: 'https://nxtgenapiqa.alphabetabox.com/zm',
      // transformResponse: this.transformResponse,
      extras: {
        timeout: config.APP_REMOTE_CONFIG.timeout
      }
    })
    const { data = {}, kind = '' } = result
    const zoomListing = {
      list: [...data.data.mainLobbyZoomSharedData['11']['1']],
      serverAddress: data.data.mainLobbyZoomSharedData['11']['1'][0].serverAddress,
    }
    if (kind === API_OK) {
      return { kind, msg: zoomListing }
    } else {
      throw new Error(result)
    }
  }

  // transformResponse = ({ response }) => {
  //   const { data } = response
  //   const zoomListing = {
  //     list: [...data.data.mainLobbyZoomSharedData['11']['1']],
  //     serverAddress: data.data.mainLobbyZoomSharedData['11']['1'][0].serverAddress,
  //   }
  //   return { list: zoomListing }
  // }

}
