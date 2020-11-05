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

  const response = await this._socket.emitAsync('request', request)

  return true

}

function chatMessageDetails(response) {
  if (!response) return {}

  return {
    userName: response.userName,
    userId: response.userId,
    message: response.message,
    chatBubble: response.chatBubble,
    avatarNumber: response.avatarNumber,
    seatId: response.tableIndex,
  }
}

export default {
  requestMethod: sendChatMessage,
  responseHandlers: [{
    triggerAction: 'ChatMessageResponse',
    mobxEventName: 'showChatMessage',
    processMethod: chatMessageDetails,
  }]
}
