import { TableConnector } from '../../connector'

function chatMessageDetails(this: TableConnector, response) {
  if (!response) return {}

  return {
    userName: this.parseString(response.userName),
    userId: this.parseInt(response.userId),
    message: this.parseString(response.message),
    chatBubble: response.chatBubble,
    avatarNumber: this.parseInt(response.avatarNumber),
    userSeatId: this.parseInt(response.tableIndex),
  }
}

function processChatMessages(this: TableConnector, response) {
  this.emit('showChatMessage', chatMessageDetails.call(this, response))
}

async function sendChatMessage(this: TableConnector, message) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const response: any = await this.emitAsync(
    'ChatMessageRequest', {
      roomId: this._roomId,
      gameType: this._gameType,
      message: message,
      sessionId: session.SESSION_ID,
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
