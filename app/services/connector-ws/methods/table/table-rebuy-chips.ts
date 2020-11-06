import { TableConnector } from '../../connector'

function processReBuyChips(this: TableConnector, response) {
  this.emit('rebuyResponse', response)
}

async function reBuyChips(this: TableConnector, roomId, gameType) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const response: any = await this.emitAsync(
    'RebuyRequest', {
      roomId: roomId,
      sessionId: session.SESSION_ID,
      gameType: gameType,
    },
  )
  processReBuyChips.call(this, response)
}

export default {
  requestMethod: reBuyChips,
  // triggerAction: 'rebuyResponse',
}
