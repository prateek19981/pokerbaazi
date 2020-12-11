import { TableConnector } from '../../connector'

async function setAutoAddOn(this: TableConnector, addonTarget: number) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const response: any = await this.emitAsync(
    'AutoAddonTargetRequest', {
      roomId: this.roomId,
      gameType: this.gameType,
      sessionId: session.SESSION_ID,
      addonTarget: addonTarget,
    }
  )
}

export default {
  requestMethod: setAutoAddOn,
}
