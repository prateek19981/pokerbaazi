import { TableConnector } from '../../connector'

async function quit(this: TableConnector, roomId, gameType) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const response = await this._socket.emitAsync
  (
    'QuitTableRequest', {
      roomId: roomId,
      sessionId: session.SESSION_ID,
      gameType: gameType,
    },
  )

  this.emit('quitTable', { isSuccess: true })
}

export default {
  requestMethod: quit,
  // triggerAction: 'quitTableResponse',
}
