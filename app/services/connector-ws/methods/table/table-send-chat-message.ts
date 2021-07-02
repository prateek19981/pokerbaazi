import { TableConnector } from '../../connector'

function getMessage(msg) {
  const messageData = msg.split('::')
  if (messageData.length === 1 || !(messageData[1].includes('replyUsername') && messageData[2].includes('replyMessage') && messageData[3].includes('message'))) {
    return {
      message: msg,
      replyUsername: '',
      replyMessage: ''
    }
  }
  const replyUsername = messageData[1]?.split(':')?.[1] ?? ''
  const replyMessage = messageData[2]?.split(':')?.[1] ?? ''
  const message = messageData[3]?.split(':')?.[1] ?? ''

  return {
    message,
    replyUsername,
    replyMessage
  }

}

function chatMessageInfo(this: TableConnector, response: any) {
  const source = response.classObj
  const result = { username: null, avatarId: null, seatId: null, userId: null, message: null, replyUsername: null, replyMessage: null }
  const { message = '', replyUsername = '', replyMessage = '' } = getMessage(source.message)
  result.username = this.parseString(source.userName)
  result.message = this.parseString(message)
  result.replyUsername = this.parseString(replyUsername)
  result.replyMessage = this.parseString(replyMessage)
  result.avatarId = this.parseInt(source.avatarNumber)
  result.seatId = this.parseInt(source.tableIndex)
  result.userId = this.parseInt(source.userId)

  return result
}

function processChatMessages(this: TableConnector, response: any) {
  const source = response.classObj
  const result = { chatMessage: { }, gameHandId: null, timestamp: 0 }

  const chatMessage = chatMessageInfo.call(this, response)

  result.chatMessage = chatMessage
  result.gameHandId = this.parseInt(source.playGroupId)
  result.timestamp = null

  this.fireAnimationEvent('table-chat-message', result)

  if (this.parseBool(source.chatBubble)) {
    result.timestamp = source.timestamp

    this.fireAnimationEvent('table-chat-bubble-show', result)
  }

  return result
}

async function sendChatMessage(this: TableConnector, message: string) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  try {
    const response: any = await this.emitAsync(
      'ChatMessageRequest', {
        roomId: this.roomId,
        gameType: this.gameType,
        message: message,
        sessionId: session.SESSION_ID,
      }, [{
        triggerAction: 'ChatMessageResponse',
        processMethod: processChatMessages,
      }],
    )
    return response.ChatMessageResponse
  } catch {
    // Handle err
  }
}

export default {
  requestMethod: sendChatMessage,
  responseHandlers: [{
    triggerAction: 'ChatMessageResponse',
    processMethod: processChatMessages
  }]
}
