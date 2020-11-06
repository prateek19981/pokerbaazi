import { TableConnector } from '../../connector'

async function userSitOut(this: TableConnector, sitOut, type) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const response = await this._socket.emitAsync(
    'SitoutRequest', {
      roomId: this._roomId,
      gameType: this._gameType,
      sitOut: sitOut,
      type: type,
      sessionId: session.SESSION_ID
    }
  )

  return true
}

function getSitOutDetails(this: TableConnector, response) {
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
