import { TableConnector } from '@services'

function getSitOutDetails(this: TableConnector, data) {
  return { userSeatId: this.parseInt(data.tableIndex), status: 3 }
}

function setSitOutState(this: TableConnector) {
  return { isPlaying: false }
}

function getPostBlindStatus(this: TableConnector, data) {
  let status
  if (!data.autoPostBB) status = 0
  else if (data.autoPostBB && !data.autoPostBBButtonClicked) status = 1
  else status = 2

  return { postBlindStatus: this.parseInt(status), userSeatId: this.parseInt(data.tableIndex) }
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
