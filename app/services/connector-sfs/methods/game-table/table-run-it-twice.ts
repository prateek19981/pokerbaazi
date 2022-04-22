import { RIT_REQUEST } from '../sfs-connector-methods'
import { RoomHandler } from '../../connector'

async function runItTwiceRequest(this:RoomHandler, isRit) {
  const params = { isRit }
  this.sendExtensionRequest(RIT_REQUEST, params, this.room)
}

export default {
  requestMethod: runItTwiceRequest,
}
