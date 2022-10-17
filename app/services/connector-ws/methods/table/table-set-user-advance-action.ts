import { TableConnector } from '../../connector'

async function setUserAdvanceAction(this: TableConnector, checkKey, betAmount) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  try {
    await this.emitAsync('AdvancedCheckUpdateAction', {
      roomId: this.roomId,
      gameType: this.gameType,
      checkKey,
      betAmount,
      sessionId: session.SESSION_ID,
    })
  } catch {
    // Handle Error
  }
}

export default {
  requestMethod: setUserAdvanceAction,
}
