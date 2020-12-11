import { TableConnector } from '@services'

function processTourneyMessage(this: TableConnector, response: any) {
  const source = response.classObj
  const gameState: any = { }

  gameState.gameTableMessagesDetails = {
    id: this.parseInt(source.messageId),
    message: this.parseString(source.message),
    hideMessage: this.parseBool(source.hide),
    time: (this.parseInt(source.remainingMinutes) + this.parseInt(source.remainingSeconds) / 60) || null,
  }

  gameState.timestamp = source.timestamp

  if (source.messageId !== 306 && source.messageId !== 307) {

    gameState.showTableMessages = true

    this.fireDataEvent('table-show-message', gameState)

  } else {

    gameState.showTourneyBreak = true
    gameState.tourneyBreakTimer = (this.parseInt(source.remainingMinutes) + this.parseInt(source.remainingSeconds) / 60) || null
    gameState.gameTableMessagesDetails.isAddOn = this.parseString(source.message).includes('add-on') // Find a better way to filter out add on break.

    this.fireDataEvent('table-show-break', gameState)
  }

}

export default {
  responseHandlers: [{
    triggerAction: 'TournamentMessageResponse',
    processMethod: processTourneyMessage
  }]
}
