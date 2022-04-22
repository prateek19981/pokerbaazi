import { SHOW_CARDS_REQUEST } from '../sfs-connector-methods'
import { RoomHandler } from '../../connector'

function showCardsRequest(this: RoomHandler, showCardsList) {
  const params = { showCardsList }
  this.sendExtensionRequest(SHOW_CARDS_REQUEST, params, this.room)
}

export default {
  requestMethod: showCardsRequest,
}
