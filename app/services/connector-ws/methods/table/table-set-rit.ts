import { TableConnector } from '../../connector'

async function setRunItTwice(this: TableConnector, runItTwice) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  await this.emitAsync(
    'RunItTwiceRequest', {
      roomId: this.roomId,
      gameType: this.gameType,
      sessionId: session.SESSION_ID,
      runItTwice,
    }
  )

}

export default {
  requestMethod: setRunItTwice,
}
