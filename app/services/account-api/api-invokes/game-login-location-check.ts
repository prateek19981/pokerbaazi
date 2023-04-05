import ApiService from '../network/api-service'
import { BaaziLocationCheck, BaseApiHandler, DefaultResult } from '../network/api-types'

import { API_PATH, API_SUCCESS, LOCATION_CHECK_API_TIMEOUT } from '../network/api-constants'
import { config } from '@config'
import { getGameLoginLocationCheckParams } from '@utils'
import { Sentry } from '@baazi-games/rn-services-sentry'

interface USER_SESSION {
  loginRefNo: string
  userId: string
}

export class GameLoginLocationCheck implements BaseApiHandler {
  /**
   * Function to invoke POST API to check if device's location or parameters are allowed to continue
   * @param userSession
   */
  async invoke(userSession: USER_SESSION): Promise<DefaultResult> {
    const params: BaaziLocationCheck = await getGameLoginLocationCheckParams(userSession)
    const response = await ApiService.getInstance().post(
      `${API_PATH.LOCATION_CHECK}`,
      params,
      {
        baseURL: config.AUTH_LOCATION_CHECK_URL,
        extras: {
          timeout: LOCATION_CHECK_API_TIMEOUT
        },
        transformResponse: this.transformResponse,
        transformRequest: this.transformRequest,
      },
    )
    return { kind: response.kind, msg: response.data }
  }

  transformResponse = (res) => {
    const result = {
      isLocationAllowed: false,
      isDeviceParamsAllowed: false
    }
    try {
      if (res.status === API_SUCCESS && res.data?.code === 200 && res.data?.response) {
        const response = res.data.response
        result.isLocationAllowed = response.is_location_allowed
        result.isDeviceParamsAllowed = response.is_device_params_allowed
      }
    } catch (e) {
      Sentry.log(`Game Login API error: ${e}`)
    }
    return result
  }

  transformRequest = (data) => {
    return data
  }
}
