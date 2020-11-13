import { TableConnector } from '@services'

function setSitOutState(this: TableConnector, response) {
  const data: any = {
    isPlaying: false,
  }

  return data
}

function getPostBlindStatus(this: TableConnector, response) {
  if (response) {
    let status
    if (!this.parseBool(response.autoPostBB)) status = 0
    else if (this.parseBool(response.autoPostBB) && !this.parseBool(response.autoPostBBButtonClicked)) status = 1
    else status = 2

    return this.parseInt(status)
  }

  return -1
}

function processUserSitAction(this: TableConnector, response) {
  const data: any = { timestamp: 0 }

  if (response) {
    data.userState = 3
    // data.isPlaying = false // FIXME: isPlaying will be false when we chooses to sit out.
    data.postBlindStatus = getPostBlindStatus.call(this, response)
    data.seatId = this.parseInt(response.tableIndex)
    data.timestamp = this.parseInt(response.timestamp)
  }

  // this.fireEvent('table-auto-sit-out', data)

  // this.fireEvent('table-auto-player-state-change', getSitOutDetails.call(this, response))
  // this.fireEvent('table-auto-sit-out-action', setSitOutState.call(this, response))
  // this.fireEvent('table-auto-post-blind-status', getPostBlindStatus.call(this, response))
}

export default {
  responseHandlers: [{
    triggerAction: 'UserSeatActionResponse:sitaction',
    processMethod: processUserSitAction
  }]
}
