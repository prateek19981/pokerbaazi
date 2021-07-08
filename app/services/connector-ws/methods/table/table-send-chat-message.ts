import { TableConnector } from '../../connector'
import * as RNFS from 'react-native-fs'
import { Device } from '@utils'

function getMessagePath(voiceMessage, username) {
  // Extension need to come from socket
  if (voiceMessage) {
    const extension = Device.isIOS ? 'm4a' : 'mp4'
    const path = `${RNFS.DocumentDirectoryPath}/${username}-${Date.now()}.${extension}`
    RNFS.writeFile(path, voiceMessage, 'base64').then(() => { console.log('Done') }).catch((err) => { console.log(err) })
    return path
  }
  return null
}

function chatMessageInfo(this: TableConnector, response: any) {
  const source = response.classObj
  console.log(source, 'source')
  const result = { username: null, avatarId: null, seatId: null, userId: null, message: null, replyUsername: null, replyMessage: null, path: null, replyMessageType: null, voiceDuration: null }
  result.username = this.parseString(source.userName)
  result.message = this.parseString(source.message)
  result.replyUsername = this.parseString(source.replyToUsername)
  result.replyMessage = this.parseString(source.replyToMessage)
  result.replyMessageType = this.parseString(source.replyToMessageType)
  result.avatarId = this.parseInt(source.avatarNumber)
  result.seatId = this.parseInt(source.tableIndex)
  result.userId = this.parseInt(source.userId)
  result.path = getMessagePath(source.voiceMessage, source.userName)
  result.voiceDuration = this.parseInt(source.voiceDuration)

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

async function sendChatMessage(this: TableConnector, chatData) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()
  const { message = '', type = 'TEXT', replyToMessageType = '', replyToUsername = '', replyToMessage = '', voiceMessage = '', voiceDuration = 0 } = chatData
  try {
    const response: any = await this.emitAsync(
      'ChatMessageRequest', {
        roomId: this.roomId,
        gameType: this.gameType,
        message: message,
        sessionId: session.SESSION_ID,
        type: type,
        replyToMessageType: replyToMessageType,
        replyToUsername: replyToUsername,
        replyToMessage: replyToMessage,
        voiceMessage: voiceMessage,
        voiceDuration: voiceDuration,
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
