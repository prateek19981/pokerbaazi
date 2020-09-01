import { TableConnector } from '../../connector'

const extractInfo = response => {
  return { runItTwice: response.classObj.rit }
}

async function setRunItTwice(this: TableConnector, roomId, runItTwice, gameType) {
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

  try {
    const response = await this._socket.emitAsync('request', request)
    this.emit('showRit', extractInfo(response))
  } catch (err) {
    console.error('Error at setRunItTwice: ', err)
    return err
  }
}

export default {
  requestMethod: setRunItTwice,
  triggerAction: 'runItTwiceResponse',
}
