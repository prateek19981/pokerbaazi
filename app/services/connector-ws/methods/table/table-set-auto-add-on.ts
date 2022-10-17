import { TableConnector } from '../../connector'

async function setAutoAddOn(this: TableConnector, addonTarget: number) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  try {
    await this.emitAsync(
      'AutoAddonTargetRequest', {
        roomId: this.roomId,
        gameType: this.gameType,
        sessionId: session.SESSION_ID,
        addonTarget,
      },
    )
  } catch {
    // Handle Error
  }
}

export default {
  requestMethod: setAutoAddOn,
}
