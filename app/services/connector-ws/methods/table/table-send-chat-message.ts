import { RegularTableConnector } from '../../connector'

async function sendChatMessage(this: RegularTableConnector, roomId, message, gameType) {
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

  return new Promise((resolve, reject) => {
    this._socket.emitAsync('request', request).catch()

    let timeout = null

    const handleChatMessageDetails = (data: any) => {
      clearTimeout(timeout)
      resolve(data)
    }

    timeout = setTimeout(() => {
      this.off('showChatMessage', handleChatMessageDetails)

      reject(new Error('Chat message details not received!'))
    }, 5000)

    this.once('showChatMessage', handleChatMessageDetails)
  })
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
