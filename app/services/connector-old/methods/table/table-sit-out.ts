import * as util from '../../utils/util-functions'
import { TableConnector } from '../../connector'

async function tableSitOut(this: TableConnector, roomId, sitOut, type, gameType) {
  const request = {
    type: 'SitoutRequest',
    classObj: {
      sitOut: sitOut,
      type: type,
      roomId: roomId,
      sessionId: this._session.SESSION_ID,
      gameType: gameType,
    },
  }

  try {
    await this._socket.emitAsync('request', request)
  } catch (err) {
    console.error('Error at tableSitOut: ', err)
    return err
  }
}

function tableSitOutResponseHandler(response) {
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
      res[ele] = checkBox[ele]
    })
  } catch (err) {
    console.error('Error at sitOutResponseHandler', err)
    return err
  }
  return res
}

function tableSitOutAutoResponseHandler(data) {
  return { seatId: data.seatId }
}

export default {
  requestMethod: tableSitOut,
  responseHandlers: [
    {
      processMethod: tableSitOutResponseHandler,
      triggerAction: 'SitOutResponse',
      mobxEventName: 'sitOut',
    },
    {
      // TODO: Check if it's working after refactoring, since triggerAction: 'sitaction' was in the root
      processMethod: tableSitOutAutoResponseHandler,
      triggerAction: 'sitaction',
      mobxEventName: 'sitOut',
    },
  ],
}
