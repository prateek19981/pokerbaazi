import { TableConnector } from '../../connector'

async function setAutoAddOn(this: TableConnector, addonTarget: number) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  try {
    const response: any = await this.emitAsync(
      'AutoAddonTargetRequest', {
        roomId: this.roomId,
        gameType: this.gameType,
        sessionId: session.SESSION_ID,
        addonTarget: addonTarget,
      },
    )
  } catch {
    // Handle Error
  }
}

export default {
  requestMethod: setAutoAddOn,
}
