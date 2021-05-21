import { TableConnector } from '../../connector'

function processReBuyChips(this: TableConnector, response: any) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const source = response.classObj

  if (session.USER_ID === this.parseInt(source.userId)) {
    const gameState: any = {
      reBuyMessage: source.message,
      gameHandId: this.parseInt(source.playGroupId),
      timestamp: null
    }

    if (source.message) {
      this.fireAnimationEvent('table-rebuy-status', gameState)
    }
  }

}

async function reBuyChips(this: TableConnector) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const response: any = await this.emitAsync(
    'RebuyRequest', {
      roomId: this.roomId,
      gameType: this.gameType,
      sessionId: session.SESSION_ID
    },
  )

  processReBuyChips.call(this, response)
}

export default {
  requestMethod: reBuyChips,
}
