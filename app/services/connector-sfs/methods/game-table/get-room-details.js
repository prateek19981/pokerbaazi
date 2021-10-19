import * as SFS2X from 'sfs2x-api'
import { LOBBY_ROOM_DETAILS } from '../sfs-connector-methods'

async function getRoomDetails(configId) {
  try {
    const data = new SFS2X.SFSObject()
    const params = JSON.stringify({
      id: configId,
    })
    data.putUtfString('data', params)
    this.sfs[this.sfs["currentServerAddress"]].send(new SFS2X.ExtensionRequest(LOBBY_ROOM_DETAILS, data))
  } catch (err) {
    console.error(err)
  }
}

async function processRoomDetails(params) {

}

export default {
  triggerMethod: getRoomDetails,
  processMethod: processRoomDetails
}
