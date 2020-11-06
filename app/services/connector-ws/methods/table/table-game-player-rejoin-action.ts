import { TableConnector } from '@services'

function getPlayerState(this: TableConnector, data) {
  return { seatId: this.parseInt(data.tableIndex), status: 1 }
}

function getPostBlindStatus(this: TableConnector, data) {
  let status
  if (!data.autoPostBB) status = 0
  else if (data.autoPostBB && !data.autoPostBBButtonClicked) status = 1
  else status = 2

  return { postBlindStatus: status, seatId: this.parseInt(data.tableIndex) }
}

export default {
  responseHandlers: [{
    triggerAction: 'UserSeatActionResponse:backAction',
    mobxEventName: 'playerStateChange',
    processMethod: getPlayerState,
  }, {
    triggerAction: 'UserSeatActionResponse:backAction',
    mobxEventName: 'postBlindStatus',
    processMethod: getPostBlindStatus,
  }]
}
