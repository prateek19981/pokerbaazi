import { DummyRoomHandler } from '../../connector'
import { GAME_READY_REQUEST } from '../dummy-connector-methods'

async function processGameReady(this:DummyRoomHandler, params) {

}

export default {
  responseHandlers: [{
    triggerAction: GAME_READY_REQUEST,
    processMethod: processGameReady
  }]
}
