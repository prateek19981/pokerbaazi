import * as SFS2X from 'sfs2x-api'
import { WAITING_LIST_REQUEST } from '../sfs-connector-methods'
import { RoomHandler } from '../../connector'

async function waitingListRequest(this:RoomHandler, joinWaitingList, room) {
  try {
    const data = new SFS2X.SFSObject()
    const params = JSON.stringify({
      joinWaitingList: joinWaitingList,
    })
    data.putUtfString('data', params)
    this.sfs.send(new SFS2X.ExtensionRequest(WAITING_LIST_REQUEST, data, room))
  } catch (err) {
    console.error(err)
  }
}

async function processWaitingListStatus(this:RoomHandler, params) {

}

export default {
  requestMethod: waitingListRequest,
  responseHandlers: [{
    triggerAction: WAITING_LIST_REQUEST,
    processMethod: processWaitingListStatus
  }]
}
