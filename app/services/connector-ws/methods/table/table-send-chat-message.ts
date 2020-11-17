import { TableConnector } from '../../connector'

function chatMessageInfo(this: TableConnector, response: any) {
  const source = response.classObj
  const result = {
    username: null,
    userId: null,
    message: null,
    avatarId: null,
    seatId: null
  }

  result.username = this.parseString(source.userName)
  result.userId = this.parseInt(source.userId)
  result.message = this.parseString(source.message)
  result.avatarId = this.parseInt(source.avatarNumber)
  result.seatId = this.parseInt(source.tableIndex)

  return result
}

function processChatMessages(this: TableConnector, response: any) {
  const result = { chatMessage: { }, timestamp: 0 }

  const chatMessage = chatMessageInfo.call(this, response)

  result.chatMessage = chatMessage
  result.timestamp = response.classObj.timestamp

  this.fireEvent('table-show-chat-message', result)
}

function processAutoChatMessages(this: TableConnector, response: any) {
  const result = { chatMessage: { }, timestamp: 0 }

  const chatMessage = chatMessageInfo.call(this, response)

  result.chatMessage = chatMessage
  result.timestamp = response.classObj.timestamp

  this.fireEvent('table-show-chat-message', result)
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
