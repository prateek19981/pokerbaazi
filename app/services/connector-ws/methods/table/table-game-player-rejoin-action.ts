import { TableConnector } from '@services'

function getPlayerState(this: TableConnector, response) {
  const data = {
    seatId: -1,
    status: 1,
    timestamp: 0,
  }

  if (response) {
    data.seatId = this.parseInt(response.tableIndex)
    data.timestamp = this.parseInt(response.timestamp)
  }

  return data
}

function getPostBlindStatus(this: TableConnector, response) {
  const data = {
    seatId: -1,
    postBlindStatus: -1,
    timestamp: 0,
  }

  if (response) {
    let status
    if (!this.parseBool(response.autoPostBB)) status = 0
    else if (this.parseBool(response.autoPostBB) && !this.parseBool(response.autoPostBBButtonClicked)) status = 1
    else status = 2

    data.seatId = this.parseInt(response.tableIndex)
    data.postBlindStatus = this.parseInt(status)
    data.timestamp = this.parseInt(response.timestamp)
  }

  return data
}

function processUserBackAction(this: TableConnector, response) {
  this.fireEvent('table-auto-player-state-change', getPlayerState.call(this, response))
  this.fireEvent('table-auto-post-blind-status', getPostBlindStatus.call(this, response))
}

export default {
  responseHandlers: [{
    triggerAction: 'UserSeatActionResponse:backAction',
    processMethod: processUserBackAction
  }]
}
