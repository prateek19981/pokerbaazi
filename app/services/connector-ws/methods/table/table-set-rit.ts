import { TableConnector } from '../../connector'

// function extractInfo (this: TableConnector, response: any) {
//   const source = response.classObj
//
//   return { runItTwice: source.rit }
// }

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
