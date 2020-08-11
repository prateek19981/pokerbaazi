import { TableConnector } from '../../connector'

async function addOnUserChips(this: TableConnector, roomId, gameType) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const request = {
    type: 'AddonRequest',
    classObj: {
      roomId: roomId,
      sessionId: session.SESSION_ID,
      gameType: gameType,
    },
  }

  try {
    await this._socket.emitAsync('request', request)
  } catch (err) {
    console.error('Error at addOnUserChips: ', err)
    return err
  }
}

export default {
  requestMethod: addOnUserChips,
  triggerAction: 'addOnResponse',
}
