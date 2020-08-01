import * as util from '../../utils/util-functions'

async function tableSitOutRequest(session, roomId, sitOut, type) {
  const request = {
    type: 'SitoutRequest',
    classObj: {
      sitOut: sitOut,
      type: type,
      roomId: roomId,
      sessionId: session.sessionId,
      gameType: 1,
    },
  }

  await this.socket.emitAsync('request', request, (err, data) => {
    if (err) {
      console.error('Error from method', err)
      return err
    }
  })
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
  } catch (e) {
    console.error('Error at sitOutResponseHandler', e)
  }
  return res
}

function tableSitOutAutoResponseHandler() {
  return { seatId: data.seatId }
}

export default {
  requestMethod: tableSitOutRequest,
  responseHandlers: [
    {
      processMethod: tableSitOutResponseHandler,
      triggerAction: 'SitOutResponse',
      mobxEventName: 'sitOut',
    }, {
      // TODO: Check if it's working after refactoring, since triggerAction: 'sitaction' was in the root
      processMethod: tableSitOutAutoResponseHandler,
      triggerAction: 'sitaction',
      mobxEventName: 'sitOut',
    },
  ],
}
