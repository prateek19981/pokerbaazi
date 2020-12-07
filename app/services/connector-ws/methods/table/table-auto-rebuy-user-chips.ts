import { TableConnector } from '../../connector'

async function autoReBuyUserChips(this: TableConnector, finalReBuy, doubleReBuy, leaveTourney,) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const response: any = await this.emitAsync(
    'RebuyAutoButtonRequest', {
      roomId: this.roomId,
      gameType: this.gameType,
      sessionId: session.SESSION_ID,
      finalRebuy: finalReBuy,
      doubleRebuy: doubleReBuy,
      leaveTourne: leaveTourney,
    },
    [{
      triggerAction: 'rebuyButtonResponse',
      processMethod: null
    }]
  )
}

export default {
  requestMethod: autoReBuyUserChips,
  triggerAction: 'rebuyButtonResponse',
}
