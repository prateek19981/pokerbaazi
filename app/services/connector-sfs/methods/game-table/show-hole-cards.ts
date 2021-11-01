import { RoomHandler } from '../../connector'
import { SHOW_HOLE_CARDS_REQUEST } from '../sfs-connector-methods'

async function processShowHoleCards(this:RoomHandler, params) {

}

export default {
  responseHandler: [{
    triggerAction: SHOW_HOLE_CARDS_REQUEST,
    processMethod: processShowHoleCards
  }]
}
