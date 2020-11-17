import { TableConnector } from '../../connector'

async function quit(this: TableConnector) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const response: any = await this.emitAsync(
    'QuitTableRequest', {
      roomId: this.roomId,
      gameType: this.gameType,
      sessionId: session.SESSION_ID
    }
  )

  return response
}

export default {
  requestMethod: quit
}
