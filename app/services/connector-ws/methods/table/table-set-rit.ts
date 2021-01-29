import { TableConnector } from '../../connector'

async function setRunItTwice(this: TableConnector, runItTwice) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const response: any = await this.emitAsync(
    'RunItTwiceRequest', {
      roomId: this.roomId,
      gameType: this.gameType,
      sessionId: session.SESSION_ID,
      runItTwice: runItTwice,
    }
  )

}

export default {
  requestMethod: setRunItTwice,
}
