import { TableConnector } from '@services'

function processTableShiftPlayers(this: TableConnector, response: any) {
  const resetState = {
    roomId: this.parseInt(response.classObj.newTableId),
    gameHandId: this.parseInt(response.classObj.playGroupId),
    timestamp: null
  }

  this.fireAnimationEvent('table-reset', resetState)
  this.fireAnimationEvent('table-shift-players', resetState)
}

export default {
  responseHandlers: [{
    triggerAction: 'TournamentTableWindowRefreshResponse',
    processMethod: processTableShiftPlayers
  }]
}
