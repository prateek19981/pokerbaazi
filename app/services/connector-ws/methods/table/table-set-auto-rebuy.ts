import { TableConnector } from '../../connector'

async function setAutoReBuy(this: TableConnector, rebuyTarget: number, isDoubleRebuy: boolean) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const response: any = await this.emitAsync(
    'AutoRebuyTargetRequest', {
      roomId: this.roomId,
      gameType: this.gameType,
      sessionId: session.SESSION_ID,
      rebuyTarget: rebuyTarget,
      doubleRebuy: isDoubleRebuy,
    }
  )
}

export default {
  requestMethod: setAutoReBuy,
}
