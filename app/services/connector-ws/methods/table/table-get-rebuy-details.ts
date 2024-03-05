import { TableConnector } from '@services'
import { TOURNEY_MESSAGES } from '@constants'
import { TourneyMessageInterface } from '../../constants'

function processAutoRebuy(this: TableConnector, response: any) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const source = response.classObj
  const reBuyDetails = source.userDetails[session.USER_ID]
  const resetTableDetails = { turnSeatId: null, gameHandId: null, timestamp: 0 }
  const userBadgeDetails = { seatId: null, status: null, timestamp: 0 }

  const gameTableMessagesDetails: TourneyMessageInterface = {
    id: TOURNEY_MESSAGES.UNKNOWN,
    message: 'Waiting for players to rebuy',
    headerLabel: '',
    showLoader: true
  }
  const reBuyMessage = { gameTableMessagesDetails, timestamp: null }

  const seatIds: number[] = []

  for (const userId in source.userDetails) {
    if (source.userDetails[userId].buttonShow) {
      seatIds.push(this.parseInt(source.userDetails[userId].tableIndex))
    }
  }

  resetTableDetails.gameHandId = this.parseInt(source.playGroupId)
  resetTableDetails.turnSeatId = null
  resetTableDetails.timestamp = null

  // Data event
  this.gameState.updateGameState('table-reset', resetTableDetails)

  // Animation events
  this.fireAnimationEvent('table-reset', resetTableDetails)
  this.fireAnimationEvent('table-tourney-message-show', reBuyMessage)

  seatIds.forEach(id => {
    userBadgeDetails.seatId = id
    userBadgeDetails.status = 'waitingForRebuy'
    userBadgeDetails.timestamp = source.timestamp

    this.fireAnimationEvent('table-player-status', userBadgeDetails)
  })

  if (this.parseBool(reBuyDetails) && this.parseBool(reBuyDetails?.buttonShow)) {
    const gameState: any = { }

    const isDoubleRebuy = this.parseBool(reBuyDetails.doubleRebuyButtonShow)

    gameState.gameReBuyDetails = {
      isAuto: true,
      isReBuyAllowed: true,
      isDoubleRebuy,
      balance: this.parseFloat(source.availableBalance),
      time: this.parseInt(source.timeCounter),

      reBuyChips: Math.floor(this.parseInt(source.chipsToBeAdded)),
      reBuyAmount:
        Math.floor(this.parseInt(source.rebuyBuyInAmount)) +
        Math.floor(this.parseInt(source.rebuyEntryAmount)),
    }

    if (isDoubleRebuy) {
      gameState.gameReBuyDetails.doubleReBuyAmount =
        Math.floor(this.parseInt(source.doubleRebuyBuyInAmount)) +
        Math.floor(this.parseInt(source.doubleRebuyEntryAmount))
    }

    gameState.timestamp = null

    this.fireAnimationEvent('table-rebuy-show', gameState)
  }
}

export default {
  responseHandlers: [{
    triggerAction: 'RebuyAutoButtonResponse',
    processMethod: processAutoRebuy
  }]
}
