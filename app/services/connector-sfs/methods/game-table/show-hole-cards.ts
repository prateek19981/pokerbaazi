import { SfsConnector } from '../../connector'
import { SHOW_HOLE_CARDS_REQUEST } from "../sfs-connector-methods"

async function processShowHoleCards(this:SfsConnector, params) {

}

export default {
  responseHandler: [{
    triggerAction: SHOW_HOLE_CARDS_REQUEST,
    processMethod: processShowHoleCards
  }]
}
