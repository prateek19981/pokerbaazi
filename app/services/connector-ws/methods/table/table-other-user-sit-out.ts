import { TableConnector } from '@services'

function getSitOutDetails(this: TableConnector, data) {
  return { seatId: this.parseInt(data.tableIndex), status: 3 }
}

function setSitOutState(this: TableConnector) {
  return { isPlaying: false }
}

function getPostBlindStatus(this: TableConnector, data) {
  let status
  if (!data.autoPostBB) status = 0
  else if (data.autoPostBB && !data.autoPostBBButtonClicked) status = 1
  else status = 2

  return { postBlindStatus: this.parseInt(status), seatId: this.parseInt(data.tableIndex) }
}

function processUserSitAction(this: TableConnector, response) {
  this.emit('playerStateChange', getSitOutDetails.call(this, response))
  this.emit('sitOutAction', setSitOutState.call(this, response))
  this.emit('postBlindStatus', getPostBlindStatus.call(this, response))
}

export default {
  responseHandlers: [{
    triggerAction: 'UserSeatActionResponse:sitaction',
    processMethod: processUserSitAction,
  }]
}
