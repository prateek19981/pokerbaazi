import * as SFS2X from 'sfs2x-api'
import { WAITING_LIST_REQUEST } from '../sfs-connector-methods'
import { SfsConnector } from '../../connector'

async function waitingListRequest(this:SfsConnector, joinWaitingList, room) {
  try {
    const data = new SFS2X.SFSObject()
    const params = JSON.stringify({
      joinWaitingList: joinWaitingList,
    })
    data.putUtfString('data', params)
    this.sfs[this.sfs["currentServerAddress"]].send(new SFS2X.ExtensionRequest(WAITING_LIST_REQUEST, data, room))
  } catch (err) {
    console.error(err)
  }
}

async function processWaitingListStatus(this:SfsConnector, params) {

}

export default {
  requestMethod: waitingListRequest,
  responseHandler: [{
    triggerAction: WAITING_LIST_REQUEST,
    processMethod: processWaitingListStatus
  }]
}
