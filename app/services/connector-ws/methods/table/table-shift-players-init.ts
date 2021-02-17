import { TableConnector } from '@services'

function processTableShiftPlayers(this: TableConnector, response: any) {
  const resetState: any = { }

  // resetState.turnSeatId = null
  // resetState.handStrength = null

  resetState.roomId = this.parseInt(response.classObj.newTableId)
  resetState.timestamp = null

  this.fireAnimationEvent('table-reset', resetState)
  this.fireAnimationEvent('table-shift-players', resetState)
}

export default {
  responseHandlers: [{
    triggerAction: 'TournamentTableWindowRefreshResponse',
    processMethod: processTableShiftPlayers
  }]
}
