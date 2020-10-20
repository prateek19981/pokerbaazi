import { TableConnector } from '../../connector'

function getGameHandHistoryDetails(response) {
  if (!response || response.data.hands) return {}

  return {
    handStrengthDetails: response.data.hands
  }
}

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

  const response = await this._socket.emitAsync('request', request)
  return getGameHandHistoryDetails(response.classObj)
}

export default {
  requestMethod: getGameHandHistory,
  triggerAction: 'handHistoryResponse',
}
