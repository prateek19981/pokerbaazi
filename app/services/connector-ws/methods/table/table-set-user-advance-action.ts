import { TableConnector } from '../../connector'

async function setUserAdvanceAction(this: TableConnector, checkKey, betAmount) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  try {
    const response: any = await this.emitAsync('AdvancedCheckUpdateAction', {
      roomId: this.roomId,
      gameType: this.gameType,
      checkKey: checkKey,
      betAmount: betAmount,
      sessionId: session.SESSION_ID,
    })
  } catch {
    // Handle Error
  }
}

export default {
  requestMethod: setUserAdvanceAction,
}
