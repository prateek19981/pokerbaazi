import { TableConnector } from '@services'

function getSitOutDetails(this: TableConnector, response) {
  if (response) {
    return { seatId: this.parseInt(response.tableIndex), status: 3 }
  }

  return {}
}

function setSitOutState(this: TableConnector) {
  return { isPlaying: false }
}

function getPostBlindStatus(this: TableConnector, response) {
  if (response) {
    let status
    if (!this.parseBool(response.autoPostBB)) status = 0
    else if (this.parseBool(response.autoPostBB) && !this.parseBool(response.autoPostBBButtonClicked)) status = 1
    else status = 2

    return { postBlindStatus: this.parseInt(status), seatId: this.parseInt(response.tableIndex) }
  }

  return {}
}

function processUserSitAction(this: TableConnector, response) {
  this.emit('auto-player-state-change', getSitOutDetails.call(this, response))
  this.emit('auto-sit-out-action', setSitOutState.call(this, response))
  this.emit('auto-post-blind-status', getPostBlindStatus.call(this, response))
}

export default {
  responseHandlers: [{
    triggerAction: 'UserSeatActionResponse:sitaction',
    processMethod: processUserSitAction
  }]
}
