import { TableConnector } from '../../connector'

function chatMessageDetails(this: TableConnector, response: any) {
  const source = response.classObj
  const result: any = { }

  result.username = this.parseString(source.userName)
  result.userId = this.parseInt(source.userId)
  result.message = this.parseString(source.message)
  // result.chatBubble = this.parseBool(source.chatBubble)
  result.avatarId = this.parseInt(source.avatarNumber)
  result.seatId = this.parseInt(source.tableIndex)

  return result
}

function processChatMessages(this: TableConnector, response: any) {
  const result: any = { }

  result.chatMessageDetails = chatMessageDetails.call(this, response)
  result.timestamp = this.parseInt(response.classObj.timestamp)

  // this.fireEvent(`table-show-chat-message`, chatMessageDetails.call(this, response))

  // this.fireEvent(`${eventType}-show-chat-message`, chatMessageDetails.call(this, response))
}

function processAutoChatMessages(this: TableConnector, response: any) {
  const result: any = { }

  result.chatMessageDetails = chatMessageDetails.call(this, response)
  result.timestamp = this.parseInt(response.classObj.timestamp)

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
