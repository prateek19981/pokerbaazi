import { TableConnector } from '../../connector'

function processQuitTable(this: TableConnector, response) {
  this.emit('quitTable', { isSuccess: true })
}

async function quit(this: TableConnector) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const response: any = await this.emitAsync(
    'QuitTableRequest', {
      roomId: this._roomId,
      gameType: this._gameType,
      sessionId: session.SESSION_ID,
    }
  )

  processQuitTable.call(this, response)
}

export default {
  requestMethod: quit,
  // triggerAction: 'quitTableResponse',
}
