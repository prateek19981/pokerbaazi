import * as util from '../../utils/util-functions'

async function chatRequest(session, roomId, message) {
  const request = {
    type: 'ChatMessageRequest',
    classObj: {
      message: message,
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

function chatMessageResponseHandler(response) {
  if (!response) {
    return {
      userName: null,
      message: null,
      chatBubble: null,
      avatarNumber: -1,
    }
  }

  const res = {}
  try {
    util.chatParams.map(ele => {
      res[ele] = response[ele]
    })
  } catch (e) {
    console.error('Error at chatMessageResponseHandler', e)
  }
  return res
}

export default {
  requestMethod: chatRequest,
  triggerAction: 'ChatMessageResponse',
  responseHandlers: [
    {
      processMethod: chatMessageResponseHandler,
      mobxEventName: 'chattingRequest',
    },
  ],
}
