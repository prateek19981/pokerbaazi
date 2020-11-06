import { TableConnector } from '../../connector'

function processQuitTable(this: TableConnector, response) {
  this.emit('quitTable', { isSuccess: true })
}

async function quit(this: TableConnector, roomId, gameType) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const response: any = await this.emitAsync(
    'QuitTableRequest', {
      roomId: roomId,
      sessionId: session.SESSION_ID,
      gameType: gameType,
    },
  )

  processQuitTable.call(this, response)
}

export default {
  requestMethod: quit,
  // triggerAction: 'quitTableResponse',
}
