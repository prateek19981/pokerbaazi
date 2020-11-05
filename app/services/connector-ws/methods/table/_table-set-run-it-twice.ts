import { RegularTableConnector } from '../../connector'

const getRitDetails = response => {
  return { runItTwice: response.classObj.rit }
}

async function setRunItTwice(this: RegularTableConnector, roomId, runItTwice, gameType) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const request = {
    type: 'RunItTwiceRequest',
    classObj: {
      runItTwice: runItTwice,
      roomId: roomId,
      sessionId: session.SESSION_ID,
      gameType: gameType,
    },
  }

  const response = await this._socket.emitAsync('request', request)
  return getRitDetails(response)
  // this.emit('showRit', getRitDetails(response))
}

export default {
  requestMethod: setRunItTwice,
  // triggerAction: 'runItTwiceResponse',
}
