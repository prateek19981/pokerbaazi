import { TABLE_EVENT } from '../sfs-connector-methods'
import { RoomHandler } from '../../connector'

async function userActionRequest(this:RoomHandler, userAction, betAmount, room) {
  const params = { userAction, betAmount, }
  this.sendExtensionRequest(TABLE_EVENT.USER_ACTION, params, room)
}

export default {
  requestMethod: userActionRequest,
}
