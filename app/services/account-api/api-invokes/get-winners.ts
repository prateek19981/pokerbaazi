import { BaseApiHandler, APIResult } from '../network/api-types'
import ApiService from '../network/api-service'
import { getAvatarIcon, getQueryString } from '@utils'

import { API_PATH, API_OK } from '../network/api-constants'

export class GetWinners implements BaseApiHandler {
  /**
   * Function to invoke GET API to fetch step progress
   * @param params
   */
  async invoke(params: []): Promise<APIResult> {
    // TODO: define request type.
    const queryString = getQueryString(params)
    const result = await ApiService.getInstance().get(`${API_PATH.RETRIEVE_WINNERS}?${queryString}`, {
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
    const { list, total_records: totalRecords } = data

    const winnersListData = list.map(item => {
      return {
        date: item.date,
        prize: item.prize,
        tournamentName: item.tournament_name,
        winners: item.winners.map(item => {
          return {
            amount: item.amount,
            image: getAvatarIcon(item.image),
            rank: item.rank,
            userName: item.username,
            winnerId: item.winner_id,
            dealDone: item.deal_making_accepted || false
          }
        })
      }
    })
    return { winnersListData, totalRecords }
  }
}
