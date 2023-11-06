import { TABLE_EVENT } from '../sfs-connector-methods'
import { RoomHandler } from '../../connector'

async function leaveSeatRequest(this:RoomHandler) {
  this.sendExtensionRequest(TABLE_EVENT.LEAVE_SEAT, null, this.room)
}

export default {
  requestMethod: leaveSeatRequest,
}
