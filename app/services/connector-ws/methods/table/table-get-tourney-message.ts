import { TableConnector } from '@services'
import { translate } from '../../../../i18n'
import { convertNumberToCommasKLC } from '../../../../utils'

const AUTO_HIDE_MESSAGE_TIME = 3000
const AUTO_HIDE_WINNER_MESSAGE_TIME = 8000

// FIXME: Discuss if we need to create translate like api at connector level also, to decouple connector from outside.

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

  gameState.gameHandId = this.parseInt(source.playGroupId)
  gameState.timestamp = null

  hideMessageState.gameHandId = this.parseInt(source.playGroupId)
  hideMessageState.timestamp = null

  if (messageId === 301) { return /* Ignore response with messageId 301  */ }

  else if (messageId === 306 || messageId === 307) {

    gameState.showTableMessages = false
    gameState.showTourneyBreak = true
    gameState.tourneyBreakTimer = (this.parseInt(source.remainingMinutes) + this.parseInt(source.remainingSeconds) / 60) || null
    gameState.gameTableMessagesDetails.hideMessage = false
    gameState.gameTableMessagesDetails.isAddOn = this.parseInt(source.breakType) === 2

  } else if (messageId === 308) {

    // FIXME: Type cast below params - BS
    const rank = source.rank
    const prize = source.prize
    const prizeCoinTypeId = source.prizeCoinTypeId
    const winnerDetails = {
      rank,
      amount: prize,
      isBounty: false,
      childTournament: prizeCoinTypeId === 8
    }
    gameState.showTourneyWinner = true
    gameState.gameTourneyWinnerDetails = winnerDetails

  } else {

    if (messageId === 302) {

      gameState.gameTableMessagesDetails.hideMessage = false
      gameState.gameTableMessagesDetails.message = translate(`tableTourneyMessages.tableClosed`)

      this.fireAnimationEvent('table-deal-making-action-hide', {})
      this.fireAnimationEvent('table-deal-making-list-hide', {})

      const timerDetails = {
        timerTournamentRemainingMinutes: 0,
        timerTournamentRemainingLevel: 0
      }
      this.fireAnimationEvent('table-details-set-data', timerDetails)

    } else if (messageId === 303) {

      const bigBlind = convertNumberToCommasKLC(this.parseInt(source.bigBlind), true, false, true)
      const smallBlind = convertNumberToCommasKLC(this.parseInt(source.smallBlind), true, false, true)
      const ante = convertNumberToCommasKLC(this.parseInt(source.ante), true, false, true)
      const isFinalLevelForRebuys = this.parseBool(source.isFinalLevelForRebuys)
      const isMultiday = this.parseBool(source.isMultiday)
      const multidayType = this.parseInt(source.multidayType)
      const multidayFinalLevel = this.parseBool(source.multidayFinalLevel)
      const multidayPlayersRemaining = this.parseInt(source.multidayPlayersRemaining)
      const multidayPlayerThreshold = this.parseInt(source.multidayPlayerThreshold)

      let headerLabel = translate(`tableTourneyMessages.normalBlindsUp`)
      if (isFinalLevelForRebuys) {
        headerLabel = translate(`tableTourneyMessages.finalLevelRebuysBlindsUp`)
      }

      const displayMessage = `${smallBlind}/${bigBlind}${this.parseInt(source.ante) > 0 ? `, ${ante} (Ante)` : ''}`

      // Multi day type 1 means it’s a level based multi day (this tournament ends at a predefined level and surviving players qualify for next tournament)
      // Multi day type 2 means it’s a percentage based multi day (in this, the tournament ends when certain number of players remain in the tournament,
      // for e.g. if it’s is configured as 10% and 1000 players play the tournaments, then tournament will end when 100 players remain)
      // So by this definition multidayFinal will only come as true when multidayType comes as 1
      // Because in multiday type 2 there is no level. We never know at what level the tournament will end

      let subMessage = ''
      if (isMultiday && multidayType === 1 && multidayFinalLevel) {
        subMessage = translate(`tableTourneyMessages.multidayLastLevel`)
      } else if (isMultiday && multidayType === 2) {
        subMessage = (translate(`tableTourneyMessages.multidayPlayersRemaining`).replace('__PLAYERS_LEFT__', multidayPlayersRemaining)).replace('__PLAYERS_THRESHOLD__', multidayPlayerThreshold)
      }

      gameState.gameTableMessagesDetails.hideMessage = true
      gameState.gameTableMessagesDetails.time = AUTO_HIDE_MESSAGE_TIME
      gameState.gameTableMessagesDetails.message = `${displayMessage}${'\n'}${subMessage}`
      gameState.gameTableMessagesDetails.headerLabel = headerLabel

    } else if (messageId === 304) {

      gameState.gameTableMessagesDetails.hideMessage = false
      gameState.gameTableMessagesDetails.message = translate(`tableTourneyMessages.tournamentFinished`)

      const timerDetails = {
        timerTournamentRemainingMinutes: 0,
        timerTournamentRemainingLevel: 0
      }
      this.fireAnimationEvent('table-details-set-data', timerDetails)

      this.fireAnimationEvent('table-deal-making-action-hide', {})
      this.fireAnimationEvent('table-deal-making-list-hide', {})

    } else if (messageId === 305) {
      gameState.gameTableMessagesDetails.hideMessage = true // Hide this message when break starts, so not passing time here
      gameState.gameTableMessagesDetails.message = translate(`tableTourneyMessages.breakStarting`)

    } else if (messageId === 309) { // Hand Starting
      gameState.gameTableMessagesDetails.headerLabel = ''
      gameState.gameTableMessagesDetails.hideMessage = true
      gameState.gameTableMessagesDetails.message = message
      gameState.gameTableMessagesDetails.time = Number(message.match(/\d+/)[0] || 0) * 1000

    } else if (messageId === 310) {
      gameState.gameTableMessagesDetails.headerLabel = translate(`tableTourneyMessages.tournamentCancelled`)
      gameState.gameTableMessagesDetails.hideMessage = false
      gameState.gameTableMessagesDetails.message = translate(`tableTourneyMessages.tournamentCancelledDesc`)

    } else if (messageId === 311) { // Bubble time or Final bubble time or Hand for Hand
      const bubbleType = this.parseInt(source.bubbleType)
      const isFinalBubble = bubbleType === 2

      gameState.gameTableMessagesDetails.hideMessage = false
      gameState.gameTableMessagesDetails.message = translate(`tableTourneyMessages.handForHand`)
      gameState.gameTableMessagesDetails.headerLabel = isFinalBubble ? translate(`tableTourneyMessages.finalBubble`) : translate(`tableTourneyMessages.normalBubble`)

    } else if (messageId === 312) {
      gameState.gameTableMessagesDetails.headerLabel = translate(`tableTourneyMessages.tournamentReschedule`)
      gameState.gameTableMessagesDetails.hideMessage = false
      gameState.gameTableMessagesDetails.message = translate(`tableTourneyMessages.tournamentRescheduleDesc`)

    } else if (messageId === 313) {
      gameState.gameTableMessagesDetails.headerLabel = translate(`tableTourneyMessages.tournamentTimesUp`)
      gameState.gameTableMessagesDetails.hideMessage = false
      gameState.gameTableMessagesDetails.message = translate(`tableTourneyMessages.tournamentTimesUpDesc`)

    } else if (messageId === 315) {
      gameState.gameTableMessagesDetails.headerLabel = ''
      gameState.gameTableMessagesDetails.hideMessage = true
      gameState.gameTableMessagesDetails.message = translate(`tableTourneyMessages.inTheMoney`)
      gameState.gameTableMessagesDetails.time = AUTO_HIDE_MESSAGE_TIME

      const emojiState = {
        emojiId: 9,
        showOnAllPlayers: true,
        timestamp: source.timestamp
      }

      this.fireAnimationEvent('table-emoji-show', emojiState)

    } else if (messageId === 322) {
      gameState.gameTableMessagesDetails.hideMessage = true
      gameState.gameTableMessagesDetails.headerLabel = ''
      gameState.gameTableMessagesDetails.message = translate(`tableTourneyMessages.dealInProgress`)
      gameState.gameTableMessagesDetails.time = (this.parseInt(source.remainingMinutes) * 60 + this.parseInt(source.remainingSeconds)) * 1000 || AUTO_HIDE_MESSAGE_TIME
      gameState.gameTableMessagesDetails.countDown = (this.parseInt(source.remainingMinutes) + this.parseInt(source.remainingSeconds) / 60) || null
    } else if (messageId === 323) {
      this.fireAnimationEvent('table-deal-making-list-hide', {})
      this.fireAnimationEvent('table-deal-making-message-show', {
        id: messageId,
        message: translate(`tableTourneyMessages.tourneyFinishOnDealSuccessful`)
      })
    } else if (messageId === 324) {
      this.fireAnimationEvent('table-deal-making-list-hide', {})
      this.fireAnimationEvent('table-deal-making-message-show', {
        id: messageId,
        message: translate(`tableTourneyMessages.dealUnsuccessful`)
      })
    } else if (messageId === 325) {
      this.fireAnimationEvent('table-deal-making-list-hide', {})
      this.fireAnimationEvent('table-deal-making-message-show', {
        id: messageId,
        message: translate(`tableTourneyMessages.dealSuccessful`)
      })
    } else if (messageId === 317) {
      gameState.gameTableMessagesDetails.hideMessage = false
      gameState.gameTableMessagesDetails.message = translate(`tableTourneyMessages.multidayLastLevel`)
    }

    gameState.showTableMessages = true

  }

  // Show/Hide tourney message
  if (gameState.showTableMessages && gameState.gameTableMessagesDetails?.message) {
    this.fireAnimationEvent('table-tourney-message-show', gameState)
  } else {
    this.fireAnimationEvent('table-tourney-message-hide', hideMessageState)
  }

  if ([323, 325].includes(messageId)) {
    const result = { timestamp: null, isDealMaking: false }
    this.fireAnimationEvent('table-deal-making-action-hide', result)
  }

  // Show/Hide tourney timer
  if (gameState.showTourneyBreak) {
    this.fireAnimationEvent('table-tourney-break-show', gameState)
    this.fireAnimationEvent('table-tourney-message-hide', hideMessageState) // Hiding message with id 305
    if (source.remainingMinutes >= 5) {
      this.fireAnimationEvent('table-deal-making-get-data', {})
    }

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
    this.fireAnimationEvent('table-deal-making-action-hide', {})
    this.fireAnimationEvent('table-deal-making-list-hide', {})
  }

}

export default {
  responseHandlers: [{
    triggerAction: 'TournamentMessageResponse',
    processMethod: processTourneyMessage
  }]
}
