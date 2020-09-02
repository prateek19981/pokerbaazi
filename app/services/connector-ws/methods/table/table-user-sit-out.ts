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
  try {
    await this._socket.emitAsync('request', request)
  } catch (err) {
    console.error('Error at userSitOut: ', err)
    return err
  }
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
  try {
    const checkBox = response.sitOutCheckBox
    util.sitOutParams.map(ele => {
      res[ele] = !!checkBox[ele]
    })
  } catch (err) {
    console.error('Error at sitOutResponseHandler: ', err)
    return err
  }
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
