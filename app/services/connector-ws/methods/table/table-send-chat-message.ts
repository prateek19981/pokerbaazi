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

function chatMessageDetails(response) {
  if (!response) return {}

  return {
    chatMessageDetails: {
      userName: response.userName,
      userId: response.userId,
      message: response.message,
      chatBubble: response.chatBubble,
      avatarNumber: response.avatarNumber,
    },
  }
}

export default {
  requestMethod: sendChatMessage,
  triggerAction: 'ChatMessageResponse',
  responseHandlers: [
    {
      processMethod: chatMessageDetails,
      mobxEventName: 'showChatMessage',
    },
  ],
}
