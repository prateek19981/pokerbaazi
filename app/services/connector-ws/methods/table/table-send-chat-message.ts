import * as util from '../../utils/util-functions'
import { TableConnector } from '../../connector'

async function sendChatMessage(this: TableConnector, roomId, message, gameType) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const request = {
    type: 'ChatMessageRequest',
    classObj: {
      message: message,
      roomId: roomId,
      sessionId: session.SESSION_ID,
      gameType: gameType,
    },
  }

  try {
    await this._socket.emitAsync('request', request)
  } catch (err) {
    console.error('Error at sendChatMessage: ', err)
    return err
  }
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
  } catch (err) {
    console.error('Error at chatMessageResponseHandler: ', err)
    return err
  }
  return res
}

export default {
  requestMethod: sendChatMessage,
  triggerAction: 'ChatMessageResponse',
  responseHandlers: [
    {
      processMethod: chatMessageResponseHandler,
      mobxEventName: 'sendChatMessage',
    },
  ],
}
