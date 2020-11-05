import { TableConnector } from '../../connector'

async function userSitOut(this: TableConnector, roomId, sitOut, type, gameType) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const response = await this._socket.emitAsync
  (
    'SitoutRequest', {
      sitOut: sitOut,
      type: type,
      roomId: roomId,
      sessionId: session.SESSION_ID,
      gameType: gameType,
    },
  )

  return true
}

function getSitOutDetails(response) {
  if (!response.sitOutCheckBox)
    return { sitOutMap: null }

  return {
    sitOutMap: {
      sitOutAll: !!response.sitOutCheckBox.sitOutAll,
      sitOutTourney: !!response.sitOutCheckBox.sitOutTourney,
      sitOutNextHand: !!response.sitOutCheckBox.sitOutNextHand,
      sitOutNextBB: !!response.sitOutCheckBox.sitOutNextBB,
      sitOutCash: !!response.sitOutCheckBox.sitOutCash,
    },
  }
}

export default {
  requestMethod: userSitOut,
  responseHandlers: [{
    triggerAction: 'SitOutResponse',
    mobxEventName: 'sitOutDetails',
    processMethod: getSitOutDetails,
  }]
}
