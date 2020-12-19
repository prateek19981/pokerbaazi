import { TableConnector } from '@services'

const AUTO_HIDE_MESSAGE_TIME = 3000

function processTourneyMessage(this: TableConnector, response: any) {
  const source = response.classObj
  const gameState: any = { }

  const message = this.parseString(source.message)
  const messageId = this.parseInt(source.messageId)

  gameState.gameTableMessagesDetails = {
    id: messageId,
    headerLabel: 'Info',
    time: null
  }

  gameState.timestamp = source.timestamp

  // if (this.parseInt(source.messageId) === 301) {
  //
  //   // Ignore response with messageId 301
  //
  // } else if (this.parseInt(source.messageId) === 308) {
  //   const rank = this.parseInt(this.parseString(source.message).replace(/[^0-9]/g, ''))
  //
  //   if (rank && (rank === 1 || rank === 2 || rank === 3)) {
  //     const winnerDetails: any = { }
  //
  //     winnerDetails.gameTourneyWinnerDetails = {
  //       rank,
  //       amount: 100, // FIXME: Ask Avneet about this amount to display
  //       isBounty: false
  //     }
  //
  //     winnerDetails.showTourneyWinner = true
  //     winnerDetails.timestamp = source.timestamp
  //
  //     this.fireDataEvent('table-show-tourney-winner', winnerDetails)
  //
  //   } else {
  //     gameState.showTableMessages = true
  //
  //     this.fireDataEvent('table-show-message', gameState)
  //   }
  // } else if (this.parseInt(source.messageId) !== 306 && this.parseInt(source.messageId) !== 307) {
  //
  //   gameState.showTableMessages = true
  //
  //   this.fireDataEvent('table-show-message', gameState)
  //
  // } else {
  //
  //   gameState.showTourneyBreak = true
  //   gameState.tourneyBreakTimer = (this.parseInt(source.remainingMinutes) + this.parseInt(source.remainingSeconds) / 60) || null
  //   gameState.gameTableMessagesDetails.isAddOn = this.parseString(source.message).includes('add-on') // Find a better way to filter out add on break.
  //
  //   this.fireDataEvent('table-show-break', gameState)
  // }

  if (messageId === 301) {

    // Ignore response with messageId 301

  } else if (messageId === 306 || messageId === 307) {

    gameState.showTableMessages = false
    gameState.showTourneyBreak = true
    gameState.gameTableMessagesDetails.hideMessage = false
    gameState.tourneyBreakTimer = (this.parseInt(source.remainingMinutes) + this.parseInt(source.remainingSeconds) / 60) || null
    gameState.gameTableMessagesDetails.isAddOn = this.parseString(source.message).includes('add-on') // FIXME: Add required param here once its added at BE.

    this.fireDataEvent('table-show-break', gameState)

  } else if (messageId === 308) {

    const rank = this.parseInt(this.parseString(source.message).replace(/[^0-9]/g, ''))

    if (rank && (rank === 1 || rank === 2 || rank === 3)) {
      const winnerDetails: any = { }

      winnerDetails.gameTourneyWinnerDetails = {
        rank,
        amount: 1000, // FIXME: Add required param here once its added at BE.
        isBounty: false
      }

      winnerDetails.showTourneyWinner = true
      winnerDetails.timestamp = source.timestamp

      this.fireDataEvent('table-show-tourney-winner', winnerDetails)

    } else {

      gameState.gameTableMessagesDetails.hideMessage = false
      gameState.showTableMessages = true

      this.fireDataEvent('table-show-message', gameState)

    }

  } else {

    if (messageId === 302) {

      gameState.gameTableMessagesDetails.hideMessage = false
      gameState.gameTableMessagesDetails.message = 'Table closed'

    } else if (messageId === 303) {

      const blindsTextIndex = message.indexOf('Blinds ')
      const blindsString = message.substring(blindsTextIndex + 7, message.length)

      const spaceIndex = blindsString.indexOf(' ')
      const blindAmount = blindsString.substring(0, spaceIndex)

      const anteTextIndex = message.indexOf('ante ')
      const anteString = message.substring(anteTextIndex + 5, message.length)

      const anteAmount = anteString.substring(0, anteString.length)

      gameState.gameTableMessagesDetails.hideMessage = true
      gameState.gameTableMessagesDetails.time = AUTO_HIDE_MESSAGE_TIME
      gameState.gameTableMessagesDetails.message = blindAmount + ', ' + anteAmount
      gameState.gameTableMessagesDetails.headerLabel = 'Blinds up'

    } else if (messageId === 304) {

      gameState.gameTableMessagesDetails.hideMessage = false
      gameState.gameTableMessagesDetails.message = 'Tournament finished'

    } else if (messageId === 305) {
      gameState.gameTableMessagesDetails.hideMessage = true // Hide this message when break starts, so not passing time here
      gameState.gameTableMessagesDetails.message = 'Break will start when hands on all tables are finished'

    } else if (messageId === 309) {

      gameState.gameTableMessagesDetails.hideMessage = true
      gameState.gameTableMessagesDetails.message = 'Hand will start in ' + source.remainingSeconds + ' seconds'
      gameState.gameTableMessagesDetails.time = (this.parseInt(source.remainingMinutes) * 60) + this.parseInt(source.remainingSeconds)

    } else if (messageId === 310) {

      gameState.gameTableMessagesDetails.hideMessage = false
      gameState.gameTableMessagesDetails.message = message

    } else if (messageId === 311) { // Final bubble

      gameState.gameTableMessagesDetails.hideMessage = true
      gameState.gameTableMessagesDetails.message = message
      gameState.gameTableMessagesDetails.time = AUTO_HIDE_MESSAGE_TIME

    } else if (messageId === 312) {

      gameState.gameTableMessagesDetails.hideMessage = true
      gameState.gameTableMessagesDetails.message = 'In the money'
      gameState.gameTableMessagesDetails.time = AUTO_HIDE_MESSAGE_TIME

      const emojiState = { timestamp: source.timestamp }

      this.fireAnimationEvent('table-show-emoji', emojiState)

    } else if (messageId === 313) {

      gameState.gameTableMessagesDetails.hideMessage = true
      gameState.gameTableMessagesDetails.message = 'Hand for Hand'
      gameState.gameTableMessagesDetails.time = AUTO_HIDE_MESSAGE_TIME

    }

    gameState.showTableMessages = true

    this.fireDataEvent('table-show-message', gameState)
  }

}

export default {
  responseHandlers: [{
    triggerAction: 'TournamentMessageResponse',
    processMethod: processTourneyMessage
  }]
}
