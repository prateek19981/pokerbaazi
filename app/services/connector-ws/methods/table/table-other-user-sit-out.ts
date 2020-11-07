import { TableConnector } from '@services'

function getSitOutDetails(this: TableConnector, response) {
  const data: any = { timestamp: 0 }

  if (response) {
    data.seatId = this.parseInt(response.tableIndex)
    data.status = 3
    data.timestamp = this.parseInt(response.timestamp)
  }

  return data
}

function setSitOutState(this: TableConnector, response) {
  const data: any = {
    isPlaying: false,
    timestamp: response ? this.parseInt(response.timestamp) : 0
  }

  return data
}

function getPostBlindStatus(this: TableConnector, response) {
  const data: any = { timestamp: 0 }

  if (response) {
    let status
    if (!response.autoPostBB) status = 0
    else if (response.autoPostBB && !response.autoPostBBButtonClicked) status = 1
    else status = 2

    data.postBlindStatus = this.parseInt(status)
    data.seatId = this.parseInt(response.tableIndex)
    data.timestamp = this.parseInt(response.timestamp)
  }

  return data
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
