import { SfsConnector } from '../../connector'
import { GAME_READY_REQUEST } from "../sfs-connector-methods"

async function processGameReady(this:SfsConnector, params) {

}

export default {
  responseHandler: [{
    triggerAction: GAME_READY_REQUEST,
    processMethod: processGameReady
  }]
}
