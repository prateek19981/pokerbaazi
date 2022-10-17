import ApiService from '../network/api-service'
import { BaseApiHandler, DefaultResult } from '../network/api-types'

import { API_OK, API_PATH } from '../network/api-constants'

export class GetStatesList implements BaseApiHandler {
  /**
   * Function to invoke GET API to fetch withdraw balances
   * @param data
   */
  async invoke(): Promise<DefaultResult> {
    const result = await ApiService.getInstance().get(API_PATH.RETRIEVE_STATES_LIST, {
      transformResponse: this.transformResponse
    })
    const { data = {}, kind = '' } = result

    if (kind === API_OK) {
      return { kind, msg: data }
    } else {
      throw new Error(result)
    }
  }

  transformResponse = ({ response }) => {
    const { data } = response
    const states = (data?.states || []).map(({ id, name }) => ({ label: name, value: id }))
    return { states }
  }
}
