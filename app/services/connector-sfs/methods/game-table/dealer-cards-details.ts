import { RoomHandler } from '../../connector'
import { DEALER_CARDS_REQUEST } from '../sfs-connector-methods'

async function processDealerCardsDetails(this:RoomHandler, params) {

}

export default {
  responseHandler: [{
    triggerAction: DEALER_CARDS_REQUEST,
    processMethod: processDealerCardsDetails
  }]
}
