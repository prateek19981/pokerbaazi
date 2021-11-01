import { RoomHandler } from '../../connector'
import { GAME_INIT_REQUEST } from '../sfs-connector-methods'

async function processGameInit(this:RoomHandler, params) {
  console.log(params)
}

export default {
  responseHandlers: [{
    triggerAction: GAME_INIT_REQUEST,
    processMethod: processGameInit
  }]
}
