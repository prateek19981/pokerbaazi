import { LEAVE_SEAT_REQUEST } from '../dummy-connector-methods'
import { DummyRoomHandler } from '../../connector'

async function processLeaveSeat(this:DummyRoomHandler, response) {

}

export default {
  responseHandlers: [{
    triggerAction: LEAVE_SEAT_REQUEST,
    processMethod: processLeaveSeat
  }]
}
