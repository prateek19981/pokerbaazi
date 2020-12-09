import { TableConnector } from '@services'

function processTourneyMessage(this: TableConnector, response: any) {
  const source = response.classObj

  if (source.messageId !== 306 && source.messageId !== 307) {
    const gameState = { gameTableMessagesDetails: { }, timestamp: 0, showTableMessages: false }

    gameState.gameTableMessagesDetails = {
      id: this.parseInt(source.messageId),
      message: this.parseString(source.message),
      hideMessage: this.parseBool(source.hide),
      time: (this.parseInt(source.remainingMinutes) * 60 + this.parseInt(source.remainingSeconds)) || null,
    }

    gameState.showTableMessages = true
    gameState.timestamp = source.timestamp

    this.fireDataEvent('table-show-message', gameState)

  } else {

    const gameState = { gameTourneyBreakDetails: { } as any, timestamp: 0, showTourneyBreak: false }

    gameState.showTourneyBreak = true
    gameState.gameTourneyBreakDetails.hideMessage = this.parseBool(source.hide)
    gameState.gameTourneyBreakDetails.message = this.parseString(source.message)
    gameState.gameTourneyBreakDetails.isAddOn = this.parseInt(source.messageId) !== 306
    gameState.gameTourneyBreakDetails.time = (this.parseInt(source.remainingMinutes) * 60 + this.parseInt(source.remainingSeconds)) || null
    gameState.timestamp = source.timestamp

    this.fireDataEvent('table-show-message', gameState)

  }
}

export default {
  responseHandlers: [{
    triggerAction: 'TournamentMessageResponse',
    processMethod: processTourneyMessage
  }]
}
