import { TableConnector } from '@services'

function processTableShiftPlayers(this: TableConnector, response: any) {
  const result: any = { }
  const resetState: any = { }

  // resetState.turnSeatId = null
  // resetState.handStrength = null
  resetState.timestamp = response.classObj.timestamp

  result.roomId = this.parseInt(response.classObj.newTableId)

  this.fireDataEvent('table-shift-players', resetState)

  this.fireAnimationEvent('table-reset', resetState)
  this.fireAnimationEvent('table-shift-players', resetState)
}

export default {
  responseHandlers: [{
    triggerAction: 'TournamentTableWindowRefreshResponse',
    processMethod: processTableShiftPlayers
  }]
}
