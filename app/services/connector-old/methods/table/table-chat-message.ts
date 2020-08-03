import * as util from '../../utils/util-functions'
import { TableConnector } from '../../connector'

async function tableChat(this: TableConnector, roomId, message, gameType) {
  const request = {
    type: 'ChatMessageRequest',
    classObj: {
      message: message,
      roomId: roomId,
      sessionId: this._session.SESSION_ID,
      gameType: gameType,
    },
  }

  try {
    await this._socket.emitAsync('request', request)
  } catch (err) {
    console.error('Error at tableChat: ', err)
    return err
  }
}

function tableChatMessageResponseHandler(response) {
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
  } catch (err) {
    console.error('Error at chatMessageResponseHandler', err)
    return err
  }
  return res
}

export default {
  requestMethod: tableChat,
  triggerAction: 'ChatMessageResponse',
  responseHandlers: [
    {
      processMethod: tableChatMessageResponseHandler,
      mobxEventName: 'chattingRequest',
    },
  ],
}
