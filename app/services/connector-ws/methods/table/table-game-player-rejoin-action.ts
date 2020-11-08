import { TableConnector } from '@services'

function getPlayerState(this: TableConnector, response) {
  return { seatId: this.parseInt(response.tableIndex), status: 1 }
}

function getPostBlindStatus(this: TableConnector, response) {
  let status
  if (!this.parseBool(response.autoPostBB)) status = 0
  else if (this.parseBool(response.autoPostBB) && !this.parseBool(response.autoPostBBButtonClicked)) status = 1
  else status = 2

  return { postBlindStatus: this.parseInt(status), seatId: this.parseInt(response.tableIndex) }
}

function processUserBackAction(this: TableConnector, response) {
  this.emit('auto-player-state-change', getPlayerState.call(this, response))
  this.emit('auto-post-blind-status', getPostBlindStatus.call(this, response))
}

export default {
  responseHandlers: [{
    triggerAction: 'UserSeatActionResponse:backAction',
    processMethod: processUserBackAction
  }]
}
