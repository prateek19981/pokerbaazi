import { RoomHandler } from '../../connector'
import { POT_INFO_REQUEST } from '../sfs-connector-methods'

async function processPotInfo(this:RoomHandler, params) {

}

export default {
  responseHandlers: [{
    triggerAction: POT_INFO_REQUEST,
    processMethod: processPotInfo
  }]
}
