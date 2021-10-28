import { SfsConnector } from '../../connector'
import { SEAT_INFO_REQUEST } from "../sfs-connector-methods"

async function processSeatAction(this:SfsConnector, params) {

}

export default {
  responseHandler: [{
    triggerAction: SEAT_INFO_REQUEST,
    processMethod: processSeatAction
  }]
}
