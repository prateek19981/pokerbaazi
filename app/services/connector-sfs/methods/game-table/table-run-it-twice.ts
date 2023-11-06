import { TABLE_EVENT } from '../sfs-connector-methods'
import { RoomHandler } from '../../connector'

async function runItTwiceRequest(this:RoomHandler, isRit) {
  const params = { isRit }
  this.sendExtensionRequest(TABLE_EVENT.RIT, params, this.room)
}

export default {
  requestMethod: runItTwiceRequest,
}
