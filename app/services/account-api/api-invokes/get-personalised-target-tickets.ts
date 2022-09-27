import ApiService from '../network/api-service'
import { APIResult, BaseApiHandler } from '../network/api-types'

import { API_PATH, API_OK } from '../network/api-constants'
import { getQueryString } from '@utils'

export class GetPersonalisedTargetTickets implements BaseApiHandler {
  /**
   * Function to invoke GET API to fetch user personalised targets tickets
   */
  async invoke(params: []): Promise<APIResult> {
    // TODO: define request type.
    const queryString = getQueryString(params)
    const result = await ApiService.getInstance().get(`${API_PATH.RETRIEVE_USER_TICKETS}?${queryString}`, {
      transformResponse: this.transformResponse
    })
    const { data = {}, kind = '' } = result
    if (kind === API_OK) {
      return { kind, msg: data }
    } else {
      throw new Error(result)
    }
  }

  /** func to transform account-api-invokes response */
  transformResponse = ({ response }) => {
    const { list: personalisedTargetTickets } = response.data
    let resultantObject = {}
    if (personalisedTargetTickets) {
      resultantObject = {
        tickets: personalisedTargetTickets.map((ticket) => {
          return {
            name: ticket.name,
            startDate: ticket.start_date,
          }
        }),
        totalRecords: response.data.total_records
      }
    }
    return resultantObject
  }
}
