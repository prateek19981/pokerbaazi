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

function sitOutResponseHandler(response) {
  if (!response) {
    return {
      sitOutMap: sitOutParams.map(ele => ({
        [ele]: null,
      })),
    }
  }

  return {
    sitOutMap: sitOutParams.map(ele => ({
      [ele]: !!response.sitOutCheckBox[ele],
    })),
  }
}

export default {
  requestMethod: userSitOut,
  triggerAction: 'SitOutResponse',
  responseHandlers: [
    {
      processMethod: sitOutResponseHandler,
      mobxEventName: 'sitOutDetails',
    },
  ],
}
