import { TableConnector } from '../../connector'

async function reBuyChips(this: TableConnector) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const response: any = await this.emitAsync(
    'RebuyRequest', {
      roomId: this.roomId,
      gameType: this.gameType,
      sessionId: session.SESSION_ID,
    },
    [{
      triggerAction: 'rebuyResponse',
      processMethod: null
    }]
  )
}

export default {
  requestMethod: reBuyChips,
  triggerAction: 'rebuyResponse',
}
