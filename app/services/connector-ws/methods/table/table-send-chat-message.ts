import { TableConnector } from '../../connector'

function chatMessageDetails(this: TableConnector, response) {
  const data: any = {}

  if (response) {
    data.userName = this.parseString(response.userName)
    data.userId = this.parseInt(response.userId)
    data.message = this.parseString(response.message)
    // data.chatBubble = this.parseBool(response.chatBubble)
    data.avatarNumber = this.parseInt(response.avatarNumber)
    data.seatId = this.parseInt(response.tableIndex)
  }

  return data
}

function processChatMessages(this: TableConnector, response) {
  const data: any = { timestamp: 0 }

  if (response) {
    data.chatMessageDetails = chatMessageDetails.call(this, response)
    data.timestamp = this.parseInt(response.timestamp)
  }

  // this.fireEvent(`table-show-chat-message`, chatMessageDetails.call(this, response))

  // this.fireEvent(`${eventType}-show-chat-message`, chatMessageDetails.call(this, response))
}

function processAutoChatMessages(this: TableConnector, response) {
  const data: any = { timestamp: 0 }

  if (response) {
    data.chatMessageDetails = chatMessageDetails.call(this, response)
    data.timestamp = this.parseInt(response.timestamp)
  }

  // this.fireEvent(`table-auto-show-chat-message`, chatMessageDetails.call(this, response))

  // this.fireEvent(`${eventType}-show-chat-message`, chatMessageDetails.call(this, response))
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
      processMethod: processChatMessages
    }]
  )
}

export default {
  requestMethod: sendChatMessage,
  responseHandlers: [{
    triggerAction: 'ChatMessageResponse',
    processMethod: processAutoChatMessages
  }]
}
