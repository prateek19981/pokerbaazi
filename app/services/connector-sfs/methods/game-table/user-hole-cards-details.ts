import { SfsConnector } from '../../connector'
import { HOLE_CARDS_REQUEST } from "../sfs-connector-methods"

async function processHoleCardsDetails(this:SfsConnector, params) {

}

export default {
  responseHandler: [{
    triggerAction: HOLE_CARDS_REQUEST,
    processMethod: processHoleCardsDetails
  }]
}
