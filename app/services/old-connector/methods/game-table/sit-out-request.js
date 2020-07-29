import * as util from '../../utils/util-functions'

async function sitOutRequest(session, roomId, sitOut, type) {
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
  this.gameSockets[index].emit('request', request, (err, data) => {
    if (err) {
      console.error('Error from method', err)
      return err
    }
  })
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
      res[ele] = checkBox[ele]
    })
  } catch (e) {
    console.error('Error at sitOutResponseHandler', e)
  }
  return res
}

export default {
  requestMethod: sitOutRequest,
  responseHandlers: [
    {
      processMethod: sitOutResponseHandler,
      triggerAction: 'SitOutResponse',
      mobxEventName: 'sitOut',
    },
  ],
}
