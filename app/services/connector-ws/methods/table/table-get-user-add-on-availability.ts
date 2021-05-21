import { TableConnector } from '../../connector'

function processAddOnAvailability(this: TableConnector, response: any) {
  const source = response.classObj

  const gameState: any = { }

  gameState.gameAddOnDetails = {
    balance: this.parseInt(source.availableBalance),
    isAddOnAllowed: this.parseBool(source.addonLoad),
    message: this.parseString(source.message),
    addOnAmount: Math.floor(this.parseFloat(source.addonBuyInAmount)) + Math.floor(this.parseFloat(source.addonEntryAmount)),
    addOnChips: this.parseFloat(source.chipsToBeAdded),
  }

  gameState.gameHandId = this.parseInt(source.playGroupId)
  gameState.timestamp = null

  // Show addOn modal -> addOn modal hide by manual action only
  this.fireAnimationEvent('table-add-on-modal-show', gameState)

}

async function getUserAddOnAvailability(this: TableConnector, seatId: number) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  try {
    const response: any = await this.emitAsync(
      'AddonLoadRequest', {
        roomId: this.roomId,
        gameType: this.gameType,
        sessionId: session.SESSION_ID,
        tableIndex: seatId,
      },
    )

    return processAddOnAvailability.call(this, response)
  } catch (err) {
    // Handle Error
  }
}

export default {
  requestMethod: getUserAddOnAvailability,
}
