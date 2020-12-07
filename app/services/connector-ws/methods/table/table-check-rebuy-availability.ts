import { TableConnector } from '../../connector'

async function reBuyAvailability(this: TableConnector, tableIndex) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const response: any = await this.emitAsync(
    'RebuyLoadRequest', {
      roomId: this.roomId,
      gameType: this.gameType,
      sessionId: session.SESSION_ID,
      tableIndex: tableIndex,
    },
    [{
      triggerAction: 'rebuyLoadResponse',
      processMethod: null
    }]
  )
}

export default {
  requestMethod: reBuyAvailability,
  triggerAction: 'rebuyLoadResponse',
}
