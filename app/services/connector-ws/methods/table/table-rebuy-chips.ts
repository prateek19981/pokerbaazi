import { TableConnector } from '../../connector'

async function reBuyChips(this: TableConnector, roomId, gameType) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const request = {
    type: 'RebuyRequest',
    classObj: {
      roomId: roomId,
      sessionId: session.SESSION_ID,
      gameType: gameType,
    },
  }

  try {
    await this._socket.emitAsync('request', request)
  } catch (err) {
    console.error('Error at reBuyChips: ', err)
    return err
  }
}

export default {
  requestMethod: reBuyChips,
  triggerAction: 'rebuyResponse',
}
