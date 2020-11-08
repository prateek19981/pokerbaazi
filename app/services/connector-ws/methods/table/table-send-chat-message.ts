import { TableConnector } from '../../connector'

function chatMessageDetails(this: TableConnector, response) {
  if (response) {
    return {
      userName: this.parseString(response.userName),
      userId: this.parseInt(response.userId),
      message: this.parseString(response.message),
      chatBubble: this.parseBool(response.chatBubble),
      avatarNumber: this.parseInt(response.avatarNumber),
      seatId: this.parseInt(response.tableIndex)
    }
  }

  return {}
}

function processChatMessages(this: TableConnector, response, isAutoResponse) {
  const eventType = isAutoResponse ? 'auto' : 'game'
  this.emit(`${eventType}-show-chat-message`, chatMessageDetails.call(this, response))
}

async function sendChatMessage(this: TableConnector, message) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const response: any = await this.emitAsync(
    'ChatMessageRequest', {
      roomId: this.roomId,
      gameType: this.gameType,
      message: message,
      sessionId: session.SESSION_ID,
    }, [{
      triggerAction: 'ChatMessageResponse',
      processMethod: processChatMessages.bind(false)
    }]
  )
}

export default {
  requestMethod: sendChatMessage,
  responseHandlers: [{
    triggerAction: 'ChatMessageResponse',
    processMethod: processChatMessages.bind(true)
  }]
}
