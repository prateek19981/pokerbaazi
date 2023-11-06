import { TABLE_EVENT } from '../sfs-connector-methods'
import { RoomHandler } from '../../connector'

function showCardsRequest(this: RoomHandler, showCardsList) {
  const params = { showCardsList }
  this.sendExtensionRequest(TABLE_EVENT.SHOW_CARDS, params, this.room)
}

export default {
  requestMethod: showCardsRequest,
}
