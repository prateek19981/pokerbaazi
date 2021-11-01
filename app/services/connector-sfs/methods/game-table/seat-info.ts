import { RoomHandler } from '../../connector'
import { SEAT_INFO_REQUEST } from '../sfs-connector-methods'

async function processSeatInfo(this:RoomHandler, params) {

}

export default {
  responseHandler: [{
    triggerAction: SEAT_INFO_REQUEST,
    processMethod: processSeatInfo
  }]
}
