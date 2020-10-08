import { TableConnector } from '../../connector'

const sitOutParams = ['sitOutAll', 'sitOutTourney', 'sitOutNextHand', 'sitOutNextBB', 'sitOutCash']

async function userSitOut(this: TableConnector, roomId, sitOut, type, gameType) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const request = {
    type: 'SitoutRequest',
    classObj: {
      sitOut: sitOut,
      type: type,
      roomId: roomId,
      sessionId: session.SESSION_ID,
      gameType: gameType,
    },
  }

  await this._socket.emitAsync('request', request)
}

function getSitOutDetails(response) {

  if (!response.sitOutCheckBox)
    return {
      sitOutMap: null,
    }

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
  triggerAction: 'SitOutResponse',
  responseHandlers: [
    {
      processMethod: getSitOutDetails,
      mobxEventName: 'sitOutDetails',
    },
  ],
}
