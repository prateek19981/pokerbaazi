import { TableConnector } from '@services'

function processAutoRebuy(this: TableConnector, response: any) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const source = response.classObj
  const reBuyDetails = source.userDetails[session.USER_ID]
  const resetTableDetails = { turnSeatId: null, timestamp: 0 }
  const userBadgeDetails = { seatId: null, status: null, timestamp: 0 }

  const seatIds: number[] = []

  for (const userId in source.userDetails) {
    if (source.userDetails[userId].buttonShow) {
      seatIds.push(this.parseInt(source.userDetails[userId].tableIndex))
    }
  }

  resetTableDetails.turnSeatId = null
  resetTableDetails.timestamp = null

  // Data event
  this.fireDataEvent('table-reset', resetTableDetails)

  // Animation events
  this.fireAnimationEvent('table-reset', resetTableDetails)

  seatIds.forEach(id => {
    userBadgeDetails.seatId = id
    userBadgeDetails.status = 'waitingForRebuy'
    userBadgeDetails.timestamp = source.timestamp

    this.fireAnimationEvent('table-player-badge-status', userBadgeDetails)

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
      reBuyAmount: Math.floor(this.parseInt(source.rebuyBuyInAmount)) +
        Math.floor(this.parseInt(source.rebuyEntryAmount)) +
        Math.floor(this.parseInt(source.chipsToBeAdded)),
    }

    if (isDoubleRebuy) {
      gameState.gameReBuyDetails.doubleReBuyAmount =
        Math.floor(this.parseInt(source.doubleRebuyBuyInAmount)) +
        Math.floor(this.parseInt(source.doubleRebuyEntryAmount)) +
        Math.floor(this.parseInt(source.doubleRebuyChipsToBeAdded))
    }

    // gameState.showRebuy = true
    gameState.timestamp = null

    // this.fireDataEvent('table-auto-rebuy', gameState)

    this.fireAnimationEvent('table-rebuy-show', gameState)
  }
}

export default {
  responseHandlers: [{
    triggerAction: 'RebuyAutoButtonResponse',
    processMethod: processAutoRebuy
  }]
}
