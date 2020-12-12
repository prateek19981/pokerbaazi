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

  if (this.parseInt(source.messageId) === 301) {

    // Ignore response with messageId 301

  } else if (this.parseInt(source.messageId) === 308) {
    const rank = this.parseInt(this.parseString(source.message).replace(/[^0-9]/g, ''))

    if (rank && (rank === 1 || rank === 2 || rank === 3)) {
      const winnerDetails: any = { }

      winnerDetails.gameTourneyWinnerDetails = {
        rank,
        amount: 100, // FIXME: Ask Avneet about this amount to display
        isBounty: false
      }

      winnerDetails.showTourneyWinner = true
      winnerDetails.timestamp = source.timestamp

      this.fireDataEvent('table-show-tourney-winner', winnerDetails)

    } else {
      gameState.showTableMessages = true

      this.fireDataEvent('table-show-message', gameState)
    }
  } else if (this.parseInt(source.messageId) !== 306 && this.parseInt(source.messageId) !== 307) {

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
