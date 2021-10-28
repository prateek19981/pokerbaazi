import { SfsConnector } from '../../connector'
import { POT_INFO_REQUEST } from "../sfs-connector-methods"

async function processPotInfo(this:SfsConnector, params) {

}

export default {
  responseHandler: [{
    triggerAction: POT_INFO_REQUEST,
    processMethod: processPotInfo
  }]
}
