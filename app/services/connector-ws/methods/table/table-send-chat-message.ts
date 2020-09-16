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

  await this._socket.emitAsync('request', request)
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

  return {
    userName: response.userName,
    message: response.message,
    chatBubble: response.chatBubble,
    avatarNumber: response.avatarNumber,
  }
}

export default {
  requestMethod: sendChatMessage,
  triggerAction: 'ChatMessageResponse',
  responseHandlers: [
    {
      processMethod: chatMessageResponseHandler,
      mobxEventName: 'showChatMessage',
    },
  ],
}
