import { TableConnector } from '@services'
import { translate } from '@translate'
import { TOURNEY_MESSAGES } from '@constants'

import { convertNumberToCommasKLC } from '../../../../utils'
import { WinnerPopupType } from '../../../../screens/poker-tables/poker-modals/poker-modal-winner-popup/poker-modal-winner-popup.types'
import { topRanks } from '@screens'
import { TourneyMessageInterface } from '../../constants'

const AUTO_HIDE_MESSAGE_TIME = 3000
interface GameState {
  [key:string]: boolean | string | number | ObjectType | any
  gameTableMessagesDetails?: TourneyMessageInterface
}

function processTourneyMessage(this: TableConnector, response: any) {
  const source = response.classObj
  const gameState: GameState = { }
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

  if (messageId === TOURNEY_MESSAGES.IGNORE) { return /* Ignore response with messageId 301  */ }

  else if ([TOURNEY_MESSAGES.BREAK_TIME, TOURNEY_MESSAGES.BREAK_TIME_2].includes(messageId)) {

    gameState.showTableMessages = false
    gameState.showTourneyBreak = true
    gameState.tourneyBreakTimer = (this.parseInt(source.remainingMinutes) + this.parseInt(source.remainingSeconds) / 60) || null
    gameState.gameTableMessagesDetails.hideMessage = false
    gameState.gameTableMessagesDetails.isAddOn = this.parseInt(source.breakType) === 2

  } else if (messageId === TOURNEY_MESSAGES.WINNER) {
    const rank = this.parseInt(source.rank)
    let winnerPopupType: WinnerPopupType

    if ((source.prize || source.totalUserBounty) && topRanks.includes(rank)) {
      winnerPopupType = WinnerPopupType.TOURNAMENT_WINNER
    } else {
      winnerPopupType = WinnerPopupType.TOURNAMENT_BUST_OUT
    }

    const winnerDetails: any = {
      rank,
      prize: source.prize,
      isBounty: false,
      bounty: source.totalUserBounty,
      participants: source.totalTournamentParticipants,
      isChildTournament: source.prizeCoinTypeId === 8,
      isSattyTicketRefund: this.parseBool(source.isSattyTicketRefund),
      winnerPopupType
    }

    if (winnerDetails.isChildTournament || winnerDetails.isSattyTicketRefund) {
      winnerDetails.ticketTournamentName = source.tournamentName
      winnerDetails.ticketTournamentStartTime = source.tournamentTimestamp
      winnerDetails.serverUrl = source.serverUrl
      winnerDetails.serverId = source.serverId
      winnerDetails.tournamentId = source.parentTournamentId
    }
    gameState.showTourneyWinner = true
    gameState.gameTourneyWinnerDetails = winnerDetails

  } else {

    if (messageId === TOURNEY_MESSAGES.TABLE_CLOSED) {

      gameState.gameTableMessagesDetails.hideMessage = false
      gameState.gameTableMessagesDetails.message = translate(`tableTourneyMessages.tableClosed`)

      this.fireAnimationEvent('table-deal-making-action-hide', {})
      this.fireAnimationEvent('table-deal-making-list-hide', {})

      const timerDetails = {
        timerTournamentRemainingMinutes: 0,
        timerTournamentRemainingLevel: 0
      }
      this.fireAnimationEvent('table-details-set-data', timerDetails)

    } else if (messageId === TOURNEY_MESSAGES.BLINDS_UP) {

      const bigBlind = convertNumberToCommasKLC(this.parseInt(source.bigBlind), true, false, true)
      const smallBlind = convertNumberToCommasKLC(this.parseInt(source.smallBlind), true, false, true)
      const ante = convertNumberToCommasKLC(this.parseInt(source.ante), true, false, true)
      const isFinalLevelForRebuys = this.parseBool(source.isFinalLevelForRebuys)
      const isMultiDay = this.parseBool(source.isMultiday)
      const multiDayType = this.parseInt(source.multidayType)
      const multiDayFinalLevel = this.parseBool(source.multidayFinalLevel)
      const multiDayPlayersRemaining = this.parseInt(source.multiDayPlayersRemaining)
      const multiDayPlayerThreshold = this.parseInt(source.multidayPlayerThreshold)

      let headerLabel = translate(`tableTourneyMessages.normalBlindsUp`)
      if (isFinalLevelForRebuys) {
        headerLabel = translate(`tableTourneyMessages.finalLevelRebuysBlindsUp`)
      }

      const displayMessage = `${smallBlind}/${bigBlind}${this.parseInt(source.ante) > 0 ? `, ${ante} (Ante)` : ''}`

      // Multi day type 1 means it’s a level based multi day (this tournament ends at a predefined level and surviving players qualify for next tournament)
      // Multi day type 2 means it’s a percentage based multi day (in this, the tournament ends when certain number of players remain in the tournament,
      // for e.g. if it is configured as 10% and 1000 players play the tournaments, then tournament will end when 100 players remain)
      // So by this definition multiDayFinal will only come as true when multiDayType comes as 1
      // Because in multiDay type 2 there is no level. We never know at what level the tournament will end

      let subMessage = ''
      if (isMultiDay && multiDayType === 1 && multiDayFinalLevel) {
        subMessage = translate(`tableTourneyMessages.multiDayLastLevel`)
      } else if (isMultiDay && multiDayType === 2) {
        subMessage = (translate(`tableTourneyMessages.multiDayPlayersRemaining`).replace('__PLAYERS_LEFT__', `${multiDayPlayersRemaining}`)).replace('__PLAYERS_THRESHOLD__', `${multiDayPlayerThreshold}`)
      }

      gameState.gameTableMessagesDetails.hideMessage = true
      gameState.gameTableMessagesDetails.time = AUTO_HIDE_MESSAGE_TIME
      gameState.gameTableMessagesDetails.message = subMessage ? `${displayMessage}${'\n'}${subMessage}` : `${displayMessage}`
      gameState.gameTableMessagesDetails.headerLabel = headerLabel

    } else if (messageId === TOURNEY_MESSAGES.FINISHED) {

      gameState.gameTableMessagesDetails.hideMessage = false
      gameState.gameTableMessagesDetails.message = translate(`tableTourneyMessages.tournamentFinished`)

      const timerDetails = {
        timerTournamentRemainingMinutes: 0,
        timerTournamentRemainingLevel: 0
      }
      this.fireAnimationEvent('table-details-set-data', timerDetails)

      this.fireAnimationEvent('table-deal-making-action-hide', {})
      this.fireAnimationEvent('table-deal-making-list-hide', {})

    } else if (messageId === TOURNEY_MESSAGES.BREAK_STARTING) {
      gameState.gameTableMessagesDetails.hideMessage = true // Hide this message when break starts, so not passing time here
      gameState.gameTableMessagesDetails.message = translate(`tableTourneyMessages.breakStarting`)

    } else if (messageId === TOURNEY_MESSAGES.HAND_STARTING) { // Hand Starting
      gameState.gameTableMessagesDetails.headerLabel = ''
      gameState.gameTableMessagesDetails.hideMessage = true
      gameState.gameTableMessagesDetails.message = message
      gameState.gameTableMessagesDetails.time = Number(message.match(/\d+/)[0] || 0) * 1000

    } else if (messageId === TOURNEY_MESSAGES.CANCELLED) {
      gameState.gameTableMessagesDetails.headerLabel = translate(`tableTourneyMessages.tournamentCancelled`)
      gameState.gameTableMessagesDetails.hideMessage = false
      gameState.gameTableMessagesDetails.message = translate(`tableTourneyMessages.tournamentCancelledDesc`)

    } else if (messageId === TOURNEY_MESSAGES.HAND_FOR_HAND) { // Bubble time or Final bubble time or Hand for Hand
      const bubbleType = this.parseInt(source.bubbleType)
      const isFinalBubble = bubbleType === 2

      gameState.gameTableMessagesDetails.hideMessage = false
      gameState.gameTableMessagesDetails.message = translate(`tableTourneyMessages.handForHand`)
      gameState.gameTableMessagesDetails.headerLabel = isFinalBubble ? translate(`tableTourneyMessages.finalBubble`) : translate(`tableTourneyMessages.normalBubble`)

    } else if (messageId === TOURNEY_MESSAGES.RESCHEDULED) {
      gameState.gameTableMessagesDetails.headerLabel = translate(`tableTourneyMessages.tournamentReschedule`)
      gameState.gameTableMessagesDetails.hideMessage = false
      gameState.gameTableMessagesDetails.message = translate(`tableTourneyMessages.tournamentRescheduleDesc`)

    } else if (messageId === TOURNEY_MESSAGES.TIMES_UP) {
      gameState.gameTableMessagesDetails.headerLabel = translate(`tableTourneyMessages.tournamentTimesUp`)
      gameState.gameTableMessagesDetails.hideMessage = false
      gameState.gameTableMessagesDetails.message = translate(`tableTourneyMessages.tournamentTimesUpDesc`)

    } else if (messageId === TOURNEY_MESSAGES.IN_THE_MONEY) {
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

    } else if (messageId === TOURNEY_MESSAGES.DEAL_IN_PROGRESS) {
      gameState.gameTableMessagesDetails.hideMessage = true
      gameState.gameTableMessagesDetails.headerLabel = translate(`tableTourneyMessages.dealInProgress`)
      gameState.gameTableMessagesDetails.message = ''
      gameState.gameTableMessagesDetails.time = (this.parseInt(source.remainingMinutes) * 60 + this.parseInt(source.remainingSeconds)) * 1000 || AUTO_HIDE_MESSAGE_TIME
      gameState.gameTableMessagesDetails.countDown = (this.parseInt(source.remainingMinutes) + this.parseInt(source.remainingSeconds) / 60) || null

    } else if (messageId === TOURNEY_MESSAGES.DEAL_SUCCESSFUL_TOURNEY_FINISHED) {
      this.fireAnimationEvent('table-deal-making-list-hide', {})
      this.fireAnimationEvent('table-deal-making-message-show', {
        id: messageId,
        message: translate(`tableTourneyMessages.tourneyFinishOnDealSuccessful`)
      })
    } else if (messageId === TOURNEY_MESSAGES.DEAL_UNSUCCESSFUL) {
      this.fireAnimationEvent('table-deal-making-list-hide', {})
      this.fireAnimationEvent('table-deal-making-message-show', {
        id: messageId,
        message: translate(`tableTourneyMessages.dealUnsuccessful`)
      })
    } else if (messageId === TOURNEY_MESSAGES.DEAL_SUCCESSFUL) {
      this.fireAnimationEvent('table-deal-making-list-hide', {})
      this.fireAnimationEvent('table-deal-making-message-show', {
        id: messageId,
        message: translate(`tableTourneyMessages.dealSuccessful`)
      })
    } else if (messageId === TOURNEY_MESSAGES.MULTI_DAY_LAST_LEVEL) {
      gameState.gameTableMessagesDetails.hideMessage = false
      gameState.gameTableMessagesDetails.message = translate(`tableTourneyMessages.multiDayLastLevel`)
    }

    gameState.showTableMessages = true

  }

  // Show/Hide tourney message
  if (gameState.showTableMessages && gameState.gameTableMessagesDetails?.message) {
    this.fireAnimationEvent('table-tourney-message-show', gameState)
  } else {
    this.fireAnimationEvent('table-tourney-message-hide', hideMessageState)
  }

  if ([TOURNEY_MESSAGES.DEAL_SUCCESSFUL_TOURNEY_FINISHED, TOURNEY_MESSAGES.DEAL_SUCCESSFUL].includes(messageId)) {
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
    this.fireAnimationEvent('table-tournament-winner-popup-show', { ...gameState.gameTourneyWinnerDetails })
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
