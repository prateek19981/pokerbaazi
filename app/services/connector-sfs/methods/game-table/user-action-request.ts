import * as SFS2X from 'sfs2x-api'
import { USER_ACTION_REQUEST } from '../sfs-connector-methods'
import { RoomHandler } from '../../connector'

async function userActionRequest(this:RoomHandler, userAction, betAmount, room) {
  try {
    const data = new SFS2X.SFSObject()
    const params = JSON.stringify({
      userAction: userAction,
      betAmount: betAmount,
    })
    data.putUtfString('data', params)
    this.sfs.send(new SFS2X.ExtensionRequest(USER_ACTION_REQUEST, data, room))
  } catch (err) {
    console.error(err)
  }
}

export default {
  requestMethod: userActionRequest,
}
