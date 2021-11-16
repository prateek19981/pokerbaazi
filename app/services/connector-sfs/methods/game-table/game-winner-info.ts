import { RoomHandler } from '../../connector'
import { WINNER_INFO_REQUEST } from '../sfs-connector-methods'

async function processWinnerInfo(this:RoomHandler, response: any) {

  // response missing user_id in winnerList, winTheButtonUserId, gameHandId
  return response
}

export default {
  responseHandlers: [{
    triggerAction: WINNER_INFO_REQUEST,
    processMethod: processWinnerInfo
  }]
}
