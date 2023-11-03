import { TABLE_EVENT } from '../sfs-connector-methods'
import { RoomHandler } from '../../connector'

async function waitingListRequest(this: RoomHandler, joinWaitingList: boolean, buyInAmount?: number) {
  const params = { joinWaitingList, buyInAmount }
  this.sendExtensionRequest(TABLE_EVENT.WAITING_LIST, params, this.room)
}

async function processWaitingListStatus(this:RoomHandler, params) {
  const waitingListDetails: any = { }
  waitingListDetails.usersCount = params.waitListSize
  waitingListDetails.userPosition = params.userPosition > 0 ? params.userPosition - 1 : params.userPosition
  waitingListDetails.showCheckbox = this.parseBool(params.showJoinWaitListButton)
  waitingListDetails.joined = params.userJoinedWaitingList

  waitingListDetails.gameHandId = this.parseInt(params.gameHandId)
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
    triggerAction: TABLE_EVENT.WAIT_LIST_STATUS,
    processMethod: processWaitingListStatus
  }]
}
