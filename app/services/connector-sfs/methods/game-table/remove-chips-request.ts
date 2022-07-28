import { REMOVE_CHIPS_REQUEST } from '../sfs-connector-methods'
import { RoomHandler } from '../../connector'

async function removeUserChips(this: RoomHandler, enableAutoBuyout: boolean, maxChips: number) {
  const params = { enableAutoBuyout, maxChips }
  this.sendExtensionRequest(REMOVE_CHIPS_REQUEST, params, this.room)
}

export default {
  requestMethod: removeUserChips,
}
