import { WAITING_LIST_REQUEST, WAIT_LIST_STATUS_REQUEST } from '../sfs-connector-methods'
import { RoomHandler } from '../../connector'

async function waitingListRequest(this: RoomHandler, joinWaitingList: boolean, buyInAmount?: number) {
  const params = { joinWaitingList, buyInAmount }
  this.sendExtensionRequest(WAITING_LIST_REQUEST, params, this.room)
}

async function processWaitingListStatus(this:RoomHandler, params) {
  const waitingListDetails: any = { }
  waitingListDetails.usersCount = params.waitListSize
  waitingListDetails.userPosition = params.userPosition > 0 ? params.userPosition - 1 : params.userPosition
  waitingListDetails.showCheckbox = this.parseBool(params.showJoinWaitListButton)
  waitingListDetails.joined = params.userJoinedWaitingList

  waitingListDetails.gameHandId = this.parseInt(this.gameHandId)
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
    triggerAction: WAIT_LIST_STATUS_REQUEST,
    processMethod: processWaitingListStatus
  }]
}
