import { TableConnector } from '@services'

function processTableShiftPlayers(this: TableConnector, response: any) {
  const resetState: any = { }

  // resetState.turnSeatId = null
  // resetState.handStrength = null

  const tableShiftingMessageDetails = {
    gameTableMessagesDetails: {
      id: 303, // just to show up the message same as Blinds up
      hideMessage: true,
      time: 3000,
      headerLabel: 'Info',
      message: 'You have been shifted to a new table. Good Luck!'
    }
  }
  resetState.roomId = this.parseInt(response.classObj.newTableId)
  resetState.timestamp = null

  this.fireAnimationEvent('table-reset', resetState)
  this.fireAnimationEvent('table-shift-players', resetState)
  this.fireAnimationEvent('table-tourney-message-show', tableShiftingMessageDetails)
}

export default {
  responseHandlers: [{
    triggerAction: 'TournamentTableWindowRefreshResponse',
    processMethod: processTableShiftPlayers
  }]
}
