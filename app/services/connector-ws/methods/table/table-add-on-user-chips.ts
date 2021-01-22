import { TableConnector } from '../../connector'

function processAddOnChips(this: TableConnector, response: any) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()
  const source = response.classObj

  if (session.USER_ID === this.parseInt(source.userId)) {
    const addOnState: any = { }

    if (this.parseBool(source.addOn)) {
      addOnState.addOnMessage = 'Add on successful!'
      addOnState.gameAddOn = false
    } else {
      addOnState.gameAddOn = true
      addOnState.addOnMessage = 'Add on failed!'
    }

    addOnState.timestamp = null

    this.fireAnimationEvent('table-add-on-status', addOnState)

    // Show/Hide addOn button
    if (addOnState.gameAddOn) {
      this.fireAnimationEvent('table-add-on-action-show', addOnState)
    } else {
      this.fireAnimationEvent('table-add-on-action-hide', null)
    }

  }

  if (this.parseBool(source.addOn)) {
    const balanceDetails = {
      betChipsInfo: [{
        balance: this.parseFloat(source.currentTableAmount),
        seatId: this.parseInt(source.tableIndex)
      }],
      timestamp: source.timestamp
    }

    this.fireAnimationEvent('table-player-badge-balance', balanceDetails)
  }

}

async function addOnChips(this: TableConnector) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const response: any = await this.emitAsync(
    'AddonRequest', {
      roomId: this.roomId,
      gameType: this.gameType,
      sessionId: session.SESSION_ID,
    }, [{
      triggerAction: 'AddonResponse',
      processMethod: processAddOnChips
    }]
  )
}

export default {
  requestMethod: addOnChips,
  responseHandlers: [{
    triggerAction: 'AddonResponse',
    processMethod: processAddOnChips
  }]
}
