import { TableConnector } from '../../connector'

async function getGameHandHistory(this: TableConnector, roomId, gameType) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const request = {
    type: 'HandHistoryRequest',
    classObj: {
      roomId: roomId,
      sessionId: session.SESSION_ID,
      gameType: gameType,
    },
  }

  try {
    await this._socket.emitAsync('request', request)
  } catch (err) {
    console.error('Error at getGameHandHistory: ', err)
    return err
  }
}

export default {
  requestMethod: getGameHandHistory,
  triggerAction: 'handHistoryResponse',
}
