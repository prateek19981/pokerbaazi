import { TableConnector } from '../../connector'

function chatMessageDetails(response) {
  if (!response) return {}

  return {
    userName: response.userName,
    userId: response.userId,
    message: response.message,
    chatBubble: response.chatBubble,
    avatarNumber: response.avatarNumber,
    userSeatId: response.tableIndex,
  }
}

function processChatMessages(this: TableConnector, response) {
  this.emit('showChatMessage', chatMessageDetails(response))
}

async function sendChatMessage(this: TableConnector, roomId, message, gameType) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const response: any = await this.emitAsync(
    'ChatMessageRequest', {
      message: message,
      roomId: roomId,
      sessionId: session.SESSION_ID,
      gameType: gameType,
    }, [{
      triggerAction: 'ChatMessageResponse',
      processMethod: processChatMessages,
    }]
  )

  return true

}

export default {
  requestMethod: sendChatMessage,
  responseHandlers: [{
    triggerAction: 'ChatMessageResponse',
    processMethod: processChatMessages,
  }]
}
