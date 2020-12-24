import ApiService from '../network/api-service'
import { APIResult, BaseApiHandler, DefaultResult } from '../network/api-types'

import { API_PATH, API_ENDPOINTS, API_OK } from '../network/api-constants'
import { getQueryString } from '@utils'
import { types } from 'mobx-state-tree'
import { UserTicketsData } from '../../../models/user-tickets/user-tickets-data'

export class GetUserTickets implements BaseApiHandler {
  /**
   * Function to invoke GET API to fetch user notifications
   */
  async invoke(params: []): Promise<APIResult> {
    // TODO: define request type.
    const queryString = getQueryString(params)
    const result = await ApiService.getInstance().get(
      `${API_PATH.RETRIEVE_USER_TICKETS}?${queryString}`,
      API_ENDPOINTS.PB_API_ENDPOINT,
      this.transformResponse,
    )

    const { data = {}, kind = '' } = result
    if (kind === API_OK) {
      return { kind, msg: data }
    } else {
      throw new Error(result)
    }
  }

  /** func to transform account-api-invokes response */
  transformResponse = ({ response }) => {
    const tournamentList = {}
    for (const id in response.data.tournaments) {
      const {
        name,
        type_id: typeId,
        type,
        start_date: startDate,
        buy_in: buyIn,
        tickets,
      } = response.data.tournaments[id]
      const newTickets = tickets.map((item) => ({
        ticketId: item.ticket_id,
        source: item.source,
        used: item.used,
        expireOn: item.expire_on,
        buyIn: item.buy_in,
      }))
      tournamentList[id] = { name, typeId, type, startDate, buyIn, tickets: newTickets }
      // self.tournaments.set(Number(id), result[id])
    }
    return tournamentList
  }
}
