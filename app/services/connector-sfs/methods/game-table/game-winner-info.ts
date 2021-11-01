import { RoomHandler } from '../../connector'
import { WINNER_INFO_REQUEST } from '../sfs-connector-methods'

async function processWinnerInfo(this:RoomHandler, params) {

}

export default {
  responseHandler: [{
    triggerAction: WINNER_INFO_REQUEST,
    processMethod: processWinnerInfo
  }]
}
