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
  const source = params.classObj
  const waitingListDetails: any = { }

  waitingListDetails.usersCount = source.waitingListUserId.length
  // waitingListDetails.userPosition = source.waitingListUserId.findIndex(userId => session.USER_ID === this.parseInt(userId))
  waitingListDetails.showCheckbox = this.parseBool(source.waitingListButton)
  waitingListDetails.joined = waitingListDetails.userPosition >= 0

  waitingListDetails.gameHandId = this.parseInt(source.playGroupId)
  waitingListDetails.timestamp = null

  // Animation event
  // Show/Hide waiting list
  if (waitingListDetails.showCheckbox) {
    this.fireAnimationEvent('table-waiting-list-show', waitingListDetails)
  } else {
    this.fireAnimationEvent('table-waiting-list-hide', waitingListDetails)
  }
}

export default {
  requestMethod: waitingListRequest,
  responseHandlers: [{
    triggerAction: WAITING_LIST_REQUEST,
    processMethod: processWaitingListStatus
  }]
}
