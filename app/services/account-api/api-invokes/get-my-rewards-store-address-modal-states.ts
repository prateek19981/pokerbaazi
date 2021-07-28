import ApiService from '../network/api-service'
import { BaseApiHandler, DefaultResult } from '../network/api-types'

import { API_PATH } from '../network/api-constants'
import { getQueryString } from '@utils'

export class GetMyRewardsStoreAddressModalStates implements BaseApiHandler {
  /**
   * Function to invoke GET API to fetch my rewards
   * @param params
   */
  async invoke(params: []): Promise<DefaultResult> {
    const queryString = getQueryString(params)
    const result = await ApiService.getInstance().get(`${API_PATH.MY_REWARDS_STORE_STATES}?${queryString}`, {
      transformResponse: this.transformResponse
    })
    const { data = {}, kind = '' } = result
    return { kind, msg: data }
  }

  /** func to transform account-api-invokes response */
  transformResponse = ({ response }) => {
    const statesList = []
    if (response.data.current_users_state) {
      statesList.push({
        value: response.data.current_users_state.id,
        label: response.data.current_users_state.name
      })
    }
    for (const obj of response.data.states) {
      statesList.push({
        value: obj.id,
        label: obj.name
      })
    }

    // sort by value
    statesList.sort((a, b) => (a.label > b.label) ? 1 : -1)

    // statesList.sort(function (a, b) {
    //   return a.value - b.value
    // })
    return { statesList }
  }
}
