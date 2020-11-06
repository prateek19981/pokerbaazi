import { TableConnector } from '../../connector'

async function quit(this: TableConnector) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const response = await this._socket.emitAsync(
    'QuitTableRequest', {
      roomId: this._roomId,
      gameType: this._gameType,
      sessionId: session.SESSION_ID,
    }
  )

  this.emit('quitTable', { isSuccess: true })
}

export default {
  requestMethod: quit,
  // triggerAction: 'quitTableResponse',
}
