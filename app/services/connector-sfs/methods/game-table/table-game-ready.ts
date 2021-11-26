import { RoomHandler } from '../../connector'
import { GAME_READY_REQUEST } from '../sfs-connector-methods'

async function processGameReady(this:RoomHandler, params) {

}

export default {
  responseHandlers: [{
    triggerAction: GAME_READY_REQUEST,
    processMethod: processGameReady
  }]
}
