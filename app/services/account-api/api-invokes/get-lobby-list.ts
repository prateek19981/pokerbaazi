import ApiService from '../network/api-service'
import { BaseApiHandler, APIResult } from '../network/api-types'

import { API_PATH, API_OK } from '../network/api-constants'
import { config } from '@config'

export class GetZoomLobbyList implements BaseApiHandler {
  /**
   * Function to invoke GET API to fetch zoom game listing
   */
  async invoke(): Promise<APIResult> {
    const result = await ApiService.getInstance().get(`${API_PATH.POKER_GAME_LISTING}`, {
      baseURL: config.POKER_GAME_LOBBY_BASE_URL,
      // transformResponse: this.transformResponse,
    })
    const { data = {}, kind = '' } = result
    const zoomData = data?.data?.mainLobbyZoomSharedData['11'] || {}
    let zoomList = []
    for (const id in zoomData) {
      zoomList = [...zoomList, ...zoomData[id]]
    }
    const zoomListing = {
      list: zoomList,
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
