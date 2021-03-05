import { TableConnector } from '../../connector'

async function quit(this: TableConnector) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  try {
    const response: any = await this.emitAsync(
      'QuitTableRequest', {
        roomId: this.roomId,
        gameType: this.gameType,
        sessionId: session.SESSION_ID,
      },
    )

    return response
  } catch (err) {
    // Handle Error
  }
}

export default {
  requestMethod: quit
}
