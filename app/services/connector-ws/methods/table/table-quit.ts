import { TableConnector } from '../../connector'

async function quit(this: TableConnector, roomId, gameType) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const request = {
    type: 'QuitTableRequest',
    classObj: {
      roomId: roomId,
      sessionId: session.SESSION_ID,
      gameType: gameType,
    },
  }

  try {
    await this._socket.emitAsync('request', request)
    this.emit('quitTable', { isSuccess: true })
  } catch (err) {
    console.error('Error at quit: ', err)
    return err
  }
}

export default {
  requestMethod: quit,
  triggerAction: 'quitTableResponse',
}
