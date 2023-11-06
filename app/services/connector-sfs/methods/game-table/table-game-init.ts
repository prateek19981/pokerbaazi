import { RoomHandler } from '../../connector'
import { TABLE_EVENT } from '../sfs-connector-methods'

async function processGameInit(this:RoomHandler, params) {

}

export default {
  responseHandlers: [{
    triggerAction: TABLE_EVENT.GAME_INIT,
    processMethod: processGameInit
  }]
}
