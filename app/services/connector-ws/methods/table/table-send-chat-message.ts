import { TableConnector } from '../../connector'
import * as RNFS from 'react-native-fs'
import { Device } from '@utils'

function getMessage(msg, username) {
  const messageData = msg.split('::')

  if (messageData.length === 1) {

    return {
      message: msg,
      replyUsername: '',
      replyMessage: '',
      path: ''
    }
  } else if (messageData[1]?.includes('voice')) {
    // Extension need to come from socket
    const extension = Device.isIOS ? 'm4a' : 'mp4'
    const path = `${RNFS.DocumentDirectoryPath}/${username}-${Date.now()}.${extension}`
    RNFS.writeFile(path, messageData[1]?.split(':')?.[1], 'base64').then(() => { console.log('Done') }).catch((err) => { console.log(err) })
    return {
      message: '',
      replyUsername: '',
      replyMessage: '',
      path: path
    }
  }
  const replyUsername = messageData[1]?.split(':')?.[1] ?? ''
  const replyMessage = messageData[2]?.split(':')?.[1] ?? ''
  const message = messageData[3]?.split(':')?.[1] ?? ''

  return {
    message,
    replyUsername,
    replyMessage,
    path: ''
  }

}

function chatMessageInfo(this: TableConnector, response: any) {
  const source = response.classObj
  const result = { username: null, avatarId: null, seatId: null, userId: null, message: null, replyUsername: null, replyMessage: null, path: null }
  const { message = '', replyUsername = '', replyMessage = '', path = '' } = getMessage(source.message, source.userName)
  result.username = this.parseString(source.userName)
  result.message = this.parseString(message)
  result.replyUsername = this.parseString(replyUsername)
  result.replyMessage = this.parseString(replyMessage)
  result.avatarId = this.parseInt(source.avatarNumber)
  result.seatId = this.parseInt(source.tableIndex)
  result.userId = this.parseInt(source.userId)
  result.path = path

  return result
}

function processChatMessages(this: TableConnector, response: any) {
  const source = response.classObj
  const result = { chatMessage: { }, gameHandId: null, timestamp: 0 }

  result.chatMessage = chatMessageInfo.call(this, response)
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
      10000
    )
    return response.ChatMessageResponse
  } catch (e) {
    console.log(e)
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
