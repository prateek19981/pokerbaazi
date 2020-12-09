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

  gameState.showRebuy = true
  gameState.timestamp = source.timestamp

  this.fireDataEvent('table-check-rebuy-availability', gameState)

}

async function reBuyAvailability(this: TableConnector, tableIndex) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const response: any = await this.emitAsync(
    'RebuyLoadRequest', {
      roomId: this.roomId,
      gameType: this.gameType,
      sessionId: session.SESSION_ID,
      tableIndex: tableIndex,
    }
  )
  console.log('RebuyLoadRequest', JSON.stringify({
    roomId: this.roomId,
    gameType: this.gameType,
    sessionId: session.SESSION_ID,
    tableIndex: tableIndex,
  }))

  // console.log('RebuyLoadResponse', JSON.stringify(response))
  processReBuyAvailability.call(this, response)
}

export default {
  requestMethod: reBuyAvailability,
}
