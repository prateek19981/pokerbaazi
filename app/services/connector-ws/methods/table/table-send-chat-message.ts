import { TableConnector } from '../../connector'

async function sendChatMessage(this: TableConnector, message) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const response = await this._socket.emitAsync(
    'ChatMessageRequest', {
      roomId: this._roomId,
      gameType: this._gameType,
      message: message,
      sessionId: session.SESSION_ID,
    }
  )

  return true

}

function chatMessageDetails(this: TableConnector, response) {
  if (!response) return {}

  return {
    userName: this.parseString(response.userName),
    userId: this.parseInt(response.userId),
    message: this.parseString(response.message),
    chatBubble: response.chatBubble,
    avatarNumber: this.parseInt(response.avatarNumber),
    seatId: this.parseInt(response.tableIndex),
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
