import { DummyRoomHandler } from '../../connector'
import { GAME_INIT_REQUEST } from '../dummy-connector-methods'

async function processGameInit(this:DummyRoomHandler, params) {

}

export default {
  responseHandlers: [{
    triggerAction: GAME_INIT_REQUEST,
    processMethod: processGameInit
  }]
}
