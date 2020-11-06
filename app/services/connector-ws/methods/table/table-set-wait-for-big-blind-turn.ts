import { TableConnector } from '../../connector'

function processBBTarget(this: TableConnector, response) {
  this.emit('BBTargetResponse', response)
}

async function setWaitForBigBlindTurn(this: TableConnector, roomId, bbTarget, gameType) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const response: any = await this.emitAsync(
    'BBTargetRequest', {
      bbTarget: bbTarget ? 1 : 0,
      roomId: roomId,
      sessionId: session.SESSION_ID,
      gameType: gameType,
    },
  )
}

export default {
  requestMethod: setWaitForBigBlindTurn,
  // triggerAction: 'BBTargetResponse',
}
