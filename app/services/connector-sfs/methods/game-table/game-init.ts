import { SfsConnector } from '../../connector'
import { GAME_INIT_REQUEST } from "../sfs-connector-methods"

async function processGameInit(this:SfsConnector, params) {
  console.log(params)
}

export default {
  responseHandler: [{
    triggerAction: GAME_INIT_REQUEST,
    processMethod: processGameInit
  }]
}
