import { TableConnector } from '../../connector'

async function setStraddle(this: TableConnector, straddle) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const response: any = await this.emitAsync(
    'StraddleRequest', {
      roomId: this.roomId,
      gameType: this.gameType,
      sessionId: session.SESSION_ID,
      straddle: straddle,
    }
  )
}

export default {
  requestMethod: setStraddle,
}
