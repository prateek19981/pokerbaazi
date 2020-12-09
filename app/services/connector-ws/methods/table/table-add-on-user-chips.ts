import { TableConnector } from '../../connector'

async function addOnUserChips(this: TableConnector) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const response: any = await this.emitAsync(
    'AddonRequest', {
      roomId: this.roomId,
      gameType: this.gameType,
      sessionId: session.SESSION_ID,
    },
    [{
      triggerAction: 'AddonAutoButtonShowHideResponse',
      processMethod: null
    }]
  )
}

export default {
  requestMethod: addOnUserChips,
  triggerAction: 'AddonAutoButtonShowHideResponse',
}
