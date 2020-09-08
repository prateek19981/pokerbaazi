import * as util from '../../utils/util-functions'
import { TableConnector } from '../../connector'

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
      sitOutAll: null,
      sitOutTourney: null,
      sitOutNextHand: null,
      sitOutNextBB: null,
      sitOutCash: null,
    }
  }

  const res = {}
  const checkBox = response.sitOutCheckBox
  util.sitOutParams.map(ele => {
    res[ele] = !!checkBox[ele]
  })

  return { sitOutMap: res }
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
