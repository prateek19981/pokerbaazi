import { TableConnector } from '../../connector'

function processAdvancePlayerAction(this: TableConnector, response) {
  this.emit('advancePlayerAction', response)
}

async function setUserAdvanceAction(this: TableConnector, roomId, checkKey, betAmount, gameType) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const response: any = await this.emitAsync(
    'AdvancedCheckUpdateAction', {
      checkKey: checkKey,
      betAmount: betAmount,
      roomId: roomId,
      sessionId: session.SESSION_ID,
      gameType: gameType,
    },
  )
}

export default {
  requestMethod: setUserAdvanceAction,
  // triggerAction: 'advancePlayerActionResponse',
}
