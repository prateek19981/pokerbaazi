import { TableConnector } from '@services'

function processTourneyMessage(this: TableConnector, response: any) {
  const source = response.classObj
  const gameState = { gameTableMessagesDetails: { }, timestamp: 0, showTableMessages: false }

  if (source.messageId !== 306 && source.messageId !== 307) {
    gameState.gameTableMessagesDetails = {
      id: this.parseInt(source.messageId),
      message: this.parseString(source.message),
      time: (this.parseInt(source.remainingMinutes) * 60 + this.parseInt(source.remainingSeconds)) || null,
    }

    gameState.showTableMessages = true
    gameState.timestamp = source.timestamp

    this.fireDataEvent('table-show-message', gameState)
  } else { }

}

export default {
  responseHandlers: [{
    triggerAction: 'TournamentMessageResponse',
    processMethod: processTourneyMessage
  }]
}
