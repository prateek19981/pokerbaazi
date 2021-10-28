import { SfsConnector } from '../../connector'
import { USER_TURN_REQUEST } from "../sfs-connector-methods"

async function processUserTurn(this:SfsConnector, params) {

}

export default {
  responseHandler: [{
    triggerAction: USER_TURN_REQUEST,
    processMethod: processUserTurn
  }]
}
