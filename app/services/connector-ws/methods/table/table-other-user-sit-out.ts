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
    if (!response.autoPostBB) status = 0
    else if (response.autoPostBB && !response.autoPostBBButtonClicked) status = 1
    else status = 2

    return { postBlindStatus: this.parseInt(status), seatId: this.parseInt(response.tableIndex) }
  }

  return {}
}

export default {
  responseHandlers: [{
    triggerAction: 'UserSeatActionResponse:sitaction',
    mobxEventName: 'playerStateChange',
    processMethod: getSitOutDetails,
  }, {
    triggerAction: 'UserSeatActionResponse:sitaction',
    mobxEventName: 'sitOutAction',
    processMethod: setSitOutState,
  },
  {
    triggerAction: 'UserSeatActionResponse:sitaction',
    mobxEventName: 'postBlindStatus',
    processMethod: getPostBlindStatus,
  }]
}
