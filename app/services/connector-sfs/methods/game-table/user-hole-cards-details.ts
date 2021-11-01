import { RoomHandler } from '../../connector'
import { HOLE_CARDS_REQUEST } from '../sfs-connector-methods'

async function processHoleCardsDetails(this:RoomHandler, params) {

}

export default {
  responseHandlers: [{
    triggerAction: HOLE_CARDS_REQUEST,
    processMethod: processHoleCardsDetails
  }]
}
