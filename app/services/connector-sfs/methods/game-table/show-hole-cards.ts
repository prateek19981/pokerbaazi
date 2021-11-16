import { RoomHandler } from '../../connector'
import { SHOW_HOLE_CARDS_REQUEST } from '../sfs-connector-methods'

async function processShowHoleCards(this:RoomHandler, response: any) {
  return response
}

export default {
  responseHandlers: [{
    triggerAction: SHOW_HOLE_CARDS_REQUEST,
    processMethod: processShowHoleCards
  }]
}
