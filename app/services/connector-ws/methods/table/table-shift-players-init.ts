import { TableConnector } from '@services'

function processTableShiftPlayers(this: TableConnector, response: any) {
  const result: any = { }
  const resetState = { turnSeatId: null, handStrength: null, timestamp: 0 }

  resetState.turnSeatId = null
  resetState.handStrength = null
  resetState.timestamp = response.classObj.timestamp

  result.roomId = this.parseInt(response.classObj.newTableId)

  this.fireDataEvent('table-reset', resetState)
  this.fireAnimationEvent('table-reset', resetState)
}

export default {
  responseHandlers: [{
    triggerAction: 'TournamentTableWindowRefreshResponse',
    processMethod: processTableShiftPlayers
  }]
}
