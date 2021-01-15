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

  // gameState.gameAddOn = !this.parseBool(source.addonLoad)
  gameState.showAddOn = true

  gameState.timestamp = source.timestamp

  this.fireDataEvent('table-add-on-availability', gameState)
}

async function getUserAddOnAvailability(this: TableConnector, seatId: number) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const response: any = await this.emitAsync(
    'AddonLoadRequest', {
      roomId: this.roomId,
      gameType: this.gameType,
      sessionId: session.SESSION_ID,
      tableIndex: seatId
    },
  )

  return processAddOnAvailability.call(this, response)
}

export default {
  requestMethod: getUserAddOnAvailability,
}
