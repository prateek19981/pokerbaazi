import * as SFS2X from 'sfs2x-api'
import { ADVANCE_PLAYER_ACTION_REQUEST } from '../sfs-connector-methods'

export default async function advancePlayerActionRequest(actionType, room) {
  try {
    const data = new SFS2X.SFSObject()
    const params = JSON.stringify({
      actionType: actionType,
    })
    data.putUtfString('data', params)
    this.sfs.send(new SFS2X.ExtensionRequest(ADVANCE_PLAYER_ACTION_REQUEST, data, room))
  } catch (err) {
    console.log('error', err)
  }
}
