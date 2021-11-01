import { RoomHandler } from '../../connector'
import { SEAT_INFO_REQUEST } from '../sfs-connector-methods'

async function processSeatAction(this:RoomHandler, params) {

}

export default {
  responseHandlers: [{
    triggerAction: SEAT_INFO_REQUEST,
    processMethod: processSeatAction
  }]
}
