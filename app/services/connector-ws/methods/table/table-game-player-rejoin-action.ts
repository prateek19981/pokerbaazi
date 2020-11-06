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

function processUserBackAction(this: TableConnector, response) {
  this.emit('playerStateChange', getPlayerState.call(this, response))
  this.emit('postBlindStatus', getPostBlindStatus.call(this, response))
}

export default {
  responseHandlers: [{
    triggerAction: 'UserSeatActionResponse:backAction',
    processMethod: processUserBackAction,
  }]
}
