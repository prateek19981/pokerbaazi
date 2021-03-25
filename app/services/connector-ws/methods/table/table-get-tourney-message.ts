import { TableConnector } from '@services'

const AUTO_HIDE_MESSAGE_TIME = 3000
const AUTO_HIDE_WINNER_MESSAGE_TIME = 8000

function processTourneyMessage(this: TableConnector, response: any) {
  const source = response.classObj
  const gameState: any = { }
  const hideMessageState: any = { }
  const message = this.parseString(source.message)
  const messageId = this.parseInt(source.messageId)

  gameState.gameTableMessagesDetails = {
    id: messageId,
    headerLabel: 'Info',
    time: null
  }

  gameState.timestamp = null
  hideMessageState.timestamp = null

  if (messageId === 301) {

    // Ignore response with messageId 301

  } else if (messageId === 306 || messageId === 307) {

    gameState.showTableMessages = false
    gameState.showTourneyBreak = true
    gameState.tourneyBreakTimer = (this.parseInt(source.remainingMinutes) + this.parseInt(source.remainingSeconds) / 60) || null
    gameState.gameTableMessagesDetails.hideMessage = false
    gameState.gameTableMessagesDetails.isAddOn = this.parseInt(source.breakType) === 2

  } else if (messageId === 308) {

    const rank = source.rank
    const prize = source.prize
    if (this.parseFloat(prize) > 0) {
      const winnerDetails = {
        rank,
        amount: prize,
        isBounty: false
      }
      gameState.showTourneyWinner = true
      gameState.gameTourneyWinnerDetails = winnerDetails
    }
    else {
      gameState.gameTableMessagesDetails.message = message
      gameState.gameTableMessagesDetails.hideMessage = true
      gameState.gameTableMessagesDetails.time = AUTO_HIDE_WINNER_MESSAGE_TIME
      gameState.showTableMessages = true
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
      const blindAmountArr = blindAmount.split('/')

      const updatedBlinds = {
        smallBlind: Number.parseFloat(blindAmountArr[0]),
        bigBlind: Number.parseFloat(blindAmountArr[1])
      }

      const anteTextIndex = message.indexOf('ante ')
      const anteString = message.substring(anteTextIndex + 5, message.length)

      const anteAmount = anteString.substring(0, anteString.length)

      gameState.gameTableMessagesDetails.hideMessage = true
      gameState.gameTableMessagesDetails.time = AUTO_HIDE_MESSAGE_TIME
      gameState.gameTableMessagesDetails.message = blindAmount + ', ' + anteAmount
      gameState.gameTableMessagesDetails.headerLabel = 'Blinds up'

      this.fireDataEvent('table-update-tourney-blinds', updatedBlinds) // In tournaments blinds keep updating after some regular interval

    } else if (messageId === 304) {

      gameState.gameTableMessagesDetails.hideMessage = false
      gameState.gameTableMessagesDetails.message = 'Tournament finished'

    } else if (messageId === 305) {
      gameState.gameTableMessagesDetails.hideMessage = true // Hide this message when break starts, so not passing time here
      gameState.gameTableMessagesDetails.message = 'Break will start when hands on all tables are finished'

    } else if (messageId === 309) {

      gameState.gameTableMessagesDetails.hideMessage = true
      gameState.gameTableMessagesDetails.message = message
      // gameState.gameTableMessagesDetails.time = (this.parseInt(source.remainingMinutes) * 60) + this.parseInt(source.remainingSeconds)
      gameState.gameTableMessagesDetails.time = Number(message.match(/\d+/)[0] || 0) * 1000

    } else if (messageId === 310) {

      gameState.gameTableMessagesDetails.hideMessage = false
      gameState.gameTableMessagesDetails.message = message

    } else if (messageId === 311) { // Bubble time

      gameState.gameTableMessagesDetails.hideMessage = true
      gameState.gameTableMessagesDetails.message = message
      gameState.gameTableMessagesDetails.time = AUTO_HIDE_MESSAGE_TIME

    } else if (messageId === 315) {

      gameState.gameTableMessagesDetails.hideMessage = true
      gameState.gameTableMessagesDetails.message = 'In the money'
      gameState.gameTableMessagesDetails.time = AUTO_HIDE_MESSAGE_TIME

      const emojiState = {
        emojiId: 1,
        showOnAllPlayers: true,
        timestamp: source.timestamp
      }

      this.fireAnimationEvent('table-emoji-show', emojiState)

    } else if (messageId === 318) { // Final bubble time

      gameState.gameTableMessagesDetails.hideMessage = true
      gameState.gameTableMessagesDetails.message = message
      gameState.gameTableMessagesDetails.time = AUTO_HIDE_MESSAGE_TIME

    }
    // else if (messageId === 313) { // Changed to Bubble time
    //
    //   gameState.gameTableMessagesDetails.hideMessage = true
    //   gameState.gameTableMessagesDetails.message = 'Hand for Hand'
    //   gameState.gameTableMessagesDetails.time = AUTO_HIDE_MESSAGE_TIME
    //
    // }

    gameState.showTableMessages = true

  }

  // Show/Hide tourney message
  if (gameState.showTableMessages) {
    this.fireAnimationEvent('table-tourney-message-show', gameState)
  } else {
    this.fireAnimationEvent('table-tourney-message-hide', hideMessageState)
  }

  // Show/Hide tourney timer
  if (gameState.showTourneyBreak) {
    this.fireAnimationEvent('table-tourney-break-show', gameState)
    this.fireAnimationEvent('table-tourney-message-hide', hideMessageState) // Hiding message with id 305

    // Set tourney timer
    if (gameState.tourneyBreakTimer) {
      this.fireAnimationEvent('table-tourney-break-timer-set', gameState)
    }
  } else {
    this.fireAnimationEvent('table-tourney-break-hide', hideMessageState)
  }

  // Show tourney winner
  if (gameState.showTourneyWinner) {
    this.fireAnimationEvent('table-tourney-winner-show', gameState)
  }

}

export default {
  responseHandlers: [{
    triggerAction: 'TournamentMessageResponse',
    processMethod: processTourneyMessage
  }]
}
