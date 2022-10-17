import ApiService from '../network/api-service'
import { APIResult, BaseApiHandler } from '../network/api-types'

import { API_PATH, API_OK } from '../network/api-constants'
import { getQueryString } from '@utils'

export class GetUserTickets implements BaseApiHandler {
  /**
   * Function to invoke GET API to fetch user notifications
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
    if (response.data.tournaments) {
      const tournamentList = {}
      for (const id in response.data.tournaments) {
        const {
          name,
          type_id: typeId,
          type,
          start_date: startDate,
          expire_on: expireOn,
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
        tournamentList[id] = { name, typeId, type, startDate, expireOn, buyIn, tickets: newTickets }
      }
      return { tournamentList, totalRecords: response.data.total_records }
    } else {
      const ticketList = []
      response.data?.list?.forEach((item) => {
        const {
          name,
          type_id: typeId,
          type,
          start_date: startDate,
          expire_on: expireOn,
          buy_in: buyIn,
          ticket_id: ticketId,
          source,
          used,
        } = item
        ticketList.push({ name, typeId, type, startDate, expireOn, buyIn, ticketId, source, used })
      })
      return { ticketList, totalRecords: response.data.total_records }
    }
  }
}
