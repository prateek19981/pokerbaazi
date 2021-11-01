import { RoomHandler } from '../../connector'
import { GAME_START_REQUEST } from '../sfs-connector-methods'

async function processGameStartDetails(this:RoomHandler, params) {

}

export default {
  responseHandlers: [{
    triggerAction: GAME_START_REQUEST,
    processMethod: processGameStartDetails
  }]
}
