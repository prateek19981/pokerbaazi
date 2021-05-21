import { TableConnector } from '../../connector'

function processAddOnChips(this: TableConnector, response: any) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()
  const source = response.classObj

  if (session.USER_ID === this.parseInt(source.userId)) {
    const addOnShowState: any = { }
    const addOnHideState: any = { }

    if (this.parseBool(source.addon)) {
      addOnShowState.addOnMessage = 'Add on successful!'
      addOnShowState.gameAddOn = false
    } else {
      addOnShowState.gameAddOn = true
      addOnShowState.addOnMessage = 'Add on failed!'
    }

    addOnShowState.gameHandId = this.parseInt(source.playGroupId)

    addOnShowState.timestamp = null
    addOnHideState.timestamp = null

    this.fireAnimationEvent('table-add-on-status', addOnShowState)

    // Show/Hide addOn button
    if (addOnShowState.gameAddOn) {
      this.fireAnimationEvent('table-add-on-action-show', addOnShowState)
    } else {
      this.fireAnimationEvent('table-add-on-action-hide', addOnHideState)
    }

  }

  if (this.parseBool(source.addon)) {
    const balanceDetails = {
      betChipsInfo: [{
        balance: this.parseFloat(source.currentTableAmount),
        seatId: this.parseInt(source.tableIndex)
      }],
      timestamp: source.timestamp
    }

    this.fireAnimationEvent('table-player-balance', balanceDetails)
  }

}

async function addOnChips(this: TableConnector) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()
  try {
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
  } catch (err) {
    console.log(err)
  }

}

export default {
  requestMethod: addOnChips,
  responseHandlers: [{
    triggerAction: 'AddonResponse',
    processMethod: processAddOnChips
  }]
}
