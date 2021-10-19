import { TableConnector } from '../../connector'

function processThrowObject(this: TableConnector, response: any) {
  const source = response.classObj

  if (source.message !== 'success') {

    this.fireAnimationEvent('table-throw-objects-message', { message: source.message })

  } else {

    const result = {
      objectId: this.parseInt(source.objectId),
      toSeatId: this.parseInt(source.toSeatIndex),
      fromSeatId: this.parseInt(source.fromSeatIndex),
      timestamp: source.timestamp
    }

    this.fireAnimationEvent('table-throw-objects-show', result)

  }

}

async function throwObject(this: TableConnector, fromSeatId: number, toSeatId: number, objectId: number) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  try {
    const response = await this.emitAsync(
      'ThrowObjectRequest', {
        roomId: this.roomId,
        gameType: this.gameType,
        sessionId: session.SESSION_ID,
        fromSeatIndex: fromSeatId,
        toSeatIndex: toSeatId,
        objectId: objectId,
      }
    )
    processThrowObject.call(this, response)
  } catch {
    // Handle Error
  }
}

export default {
  requestMethod: throwObject,
  responseHandlers: [{
    triggerAction: 'ThrowObjectResponse',
    processMethod: processThrowObject
  }]
}
