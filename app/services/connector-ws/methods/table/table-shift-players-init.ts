import { Sentry, TableConnector } from '@services'

function processTableShiftPlayers(this: TableConnector, response: any) {
  const resetState: any = { }

  resetState.roomId = this.parseInt(response.classObj.newTableId)
  resetState.timestamp = null
  Sentry.log('Table-shift-players : ' + JSON.stringify(response.classObj))
  this.fireAnimationEvent('table-reset', resetState)
  this.fireAnimationEvent('table-shift-players', resetState)
}

export default {
  responseHandlers: [{
    triggerAction: 'TournamentTableWindowRefreshResponse',
    processMethod: processTableShiftPlayers
  }]
}
