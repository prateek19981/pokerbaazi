import { TableConnector } from '../../connector'

async function getUserAddOnAvailability(this: TableConnector, tableIndex) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const response: any = await this.emitAsync(
    'AddonLoadRequest', {
      roomId: this.roomId,
      gameType: this.gameType,
      sessionId: session.SESSION_ID,
      tableIndex: tableIndex,
    },
    [{
      triggerAction: 'addOnLoadResponse',
      processMethod: null
    }]
  )
}

export default {
  requestMethod: getUserAddOnAvailability,
  triggerAction: 'addOnLoadResponse',
}
