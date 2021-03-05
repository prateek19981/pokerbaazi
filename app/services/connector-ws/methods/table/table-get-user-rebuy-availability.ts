import { TableConnector } from '../../connector'

function processReBuyAvailability(this: TableConnector, response: any) {
  const source = response.classObj
  const gameState: any = { }

  gameState.gameReBuyDetails = {
    balance: this.parseInt(source.availableBalance),
    message: this.parseString(source.message),
    isReBuyAllowed: this.parseBool(source.rebuyLoad),
    isDoubleRebuy: false,
    time: 0,

    reBuyChips: Math.floor(this.parseInt(source.chipsToBeAdded)),
    reBuyAmount: Math.floor(this.parseInt(source.rebuyBuyInAmount)) +
       Math.floor(this.parseInt(source.rebuyEntryAmount)),
  }

  // gameState.showRebuy = true
  gameState.timestamp = null

  // this.fireDataEvent('table-check-rebuy-availability', gameState)

  this.fireAnimationEvent('table-rebuy-show', gameState)
}

async function reBuyAvailability(this: TableConnector, tableIndex) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  try {
    const response: any = await this.emitAsync(
      'RebuyLoadRequest', {
        roomId: this.roomId,
        gameType: this.gameType,
        sessionId: session.SESSION_ID,
        tableIndex: tableIndex,
      },
    )

    processReBuyAvailability.call(this, response)
  } catch (err) {
    console.log(err)
  }
}

export default {
  requestMethod: reBuyAvailability,
}
