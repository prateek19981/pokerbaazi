import { JOIN_GAME_REQUEST } from '../dummy-connector-methods'
import { DummyRoomHandler } from '../../connector'

async function processJoinGameAfterSitOut(this:DummyRoomHandler, params) {

}

export default {
  responseHandlers: [{
    triggerAction: JOIN_GAME_REQUEST,
    processMethod: processJoinGameAfterSitOut
  }]
}
