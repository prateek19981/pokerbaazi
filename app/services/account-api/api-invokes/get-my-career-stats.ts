import ApiService from '../network/api-service'
import { BaseApiHandler, APIResult } from '../network/api-types'

import { API_PATH, API_ENDPOINTS } from '../network/api-constants'

// This is temporary data of my career stats
const TEMP_RESULT = {
  "response": {
    "data": {
      "ratios": {
        "vpip": 0.42,
        "pfr": 0.30,
        "wtsd": 0.62,
        "wsd": 0.45,
        "steal": 0.24,
        "check_raise": 0.75,
        "3bet": 0.82,
        "fold_to_3bet": 0.55,
        "cbet": 0.92,
        "fold_to_cbet": 0.59
      }
    }
  }
}

const percentValueUptoTwoDecimal = (value) => {
  const percentage = +(value * 100).toFixed(2)
  return percentage
}

const transformResponse = ({ response }) => {
  const { ratios } = response?.data || {}
  const result = {
    vpip: percentValueUptoTwoDecimal(ratios.vpip),
    pfr: percentValueUptoTwoDecimal(ratios.pfr),
    wtsd: percentValueUptoTwoDecimal(ratios.wtsd),
    wsd: percentValueUptoTwoDecimal(ratios.wsd),
    steal: percentValueUptoTwoDecimal(ratios.steal),
    checkRaise: percentValueUptoTwoDecimal(ratios.check_raise),
    threeBet: percentValueUptoTwoDecimal(ratios['3bet']),
    foldToThreeBet: percentValueUptoTwoDecimal(ratios.fold_to_3bet),
    cbet: percentValueUptoTwoDecimal(ratios.cbet),
    foldToCbet: percentValueUptoTwoDecimal(ratios.fold_to_cbet)
  }
  return { percentValue: result }
}

export class MyCareerStats implements BaseApiHandler {
  /**
   * Function to invoke GET API to fetch my career statistics
   */

  async invoke(): Promise<APIResult> {
    return { kind: 'ok', msg: transformResponse(TEMP_RESULT) }

    // TODO: remove TEMP_RESULT and integrate actual api once its avilable from server
    // const result = await ApiService.getInstance().get(
    //   API_PATH.RETRIEVE_HAND_HISTORY_DETAIL,
    //   API_ENDPOINTS.PB_API_ENDPOINT,
    // )
    // const { data = {}, kind = '' } = result
    // const { response } = data
    //
    // return { kind, msg: response.data && response.data.remaining_steps }
  }
}

