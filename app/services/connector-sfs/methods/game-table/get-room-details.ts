import * as SFS2X from 'sfs2x-api'
import { LOBBY_ROOM_DETAILS } from '../sfs-connector-methods'
import { SfsConnector } from '../../connector'

async function getRoomDetails(this:SfsConnector, configId) {
  try {
    const data = new SFS2X.SFSObject()
    const params = JSON.stringify({
      id: configId,
    })
    data.putUtfString('data', params)
    this.sfs.send(new SFS2X.ExtensionRequest(LOBBY_ROOM_DETAILS, data))
  } catch (err) {
    console.error(err)
  }
}

async function processRoomDetails(this:SfsConnector, params) {

}

export default {
  requestMethod: getRoomDetails,
  responseHandler: [{
    triggerAction: LOBBY_ROOM_DETAILS,
    processMethod: processRoomDetails
  }]
}
