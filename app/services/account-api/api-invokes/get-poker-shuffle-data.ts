import { BaseApiHandler } from '../network/api-types'
import ApiService from '../network/api-service'
import { API_PATH } from '../network/api-constants'

export class GetPokerShuffleData implements BaseApiHandler {
  /**
   * Function to invoke PUT API to change the password status
   * @param data
   */
  async invoke() {
    const result = await ApiService.getInstance().get(API_PATH.POKER_SHUFFLE)
    const { data = {}, kind = '' } = result
    return { kind, msg: data }
  }
}
