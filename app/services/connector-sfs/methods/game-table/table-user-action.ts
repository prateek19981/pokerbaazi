import { USER_ACTION_REQUEST } from '../sfs-connector-methods'
import { RoomHandler } from '../../connector'

async function userActionRequest(this:RoomHandler, userAction, betAmount, room) {
  const params = { userAction, betAmount, }
  this.sendExtensionRequest(USER_ACTION_REQUEST, params, room)
}

export default {
  requestMethod: userActionRequest,
}
