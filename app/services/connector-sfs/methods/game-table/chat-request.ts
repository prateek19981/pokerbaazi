import * as SFS2X from 'sfs2x-api'
import { CHATING_REQUEST } from '../sfs-connector-methods'
import { RoomHandler, SfsConnector } from '../../connector'
import * as RNFS from 'react-native-fs'

async function chatRequest(this: RoomHandler, message, room) {
  try {
    const data = new SFS2X.SFSObject()
    const params = JSON.stringify({
      message: message,
    })
    data.putUtfString('data', params)
    this.sfs.send(new SFS2X.ExtensionRequest(CHATING_REQUEST, data, room))
  } catch (err) {
    console.error(err)
  }
}

function getMessagePath(voiceMessage, username) {
  if (voiceMessage) {
    const path = `${RNFS.DocumentDirectoryPath}/${username}-${Date.now()}.aac`
    RNFS.writeFile(path, voiceMessage, 'base64').then()
    return path
  }
  return null
}

function chatMessageInfo(this: RoomHandler, params: any) {
  const result = { username: null, avatarId: null, seatId: null, userId: null, message: null, replyUsername: null, replyMessage: null, path: null, replyMessageType: null, voiceDuration: null }
  result.username = this.parseString(params.userName)
  result.message = this.parseString(params.message)
  result.replyUsername = this.parseString(params.replyToUsername)
  result.replyMessage = this.parseString(params.replyToMessage)
  result.replyMessageType = this.parseString(params.replyToMessageType)
  result.avatarId = this.parseInt(params.avatarNumber)
  result.seatId = this.parseInt(params.seatId) // seatId to be added in response
  result.userId = this.parseInt(params.userId) // userId to be added in response
  result.path = getMessagePath(params.voiceMessage, params.userName)
  result.voiceDuration = this.parseInt(params.voiceDuration)

  return result
}

async function processChat(this: RoomHandler, params) {
  const result = { chatMessage: {}, gameHandId: null, timestamp: 0 }

  result.chatMessage = chatMessageInfo.call(this, params)
  result.gameHandId = this.parseInt(params.gameHandId)
  result.timestamp = null

  this.fireAnimationEvent('table-chat-message', result)

  if (this.parseBool(params.chatBubble)) {
    result.timestamp = params.timestamp

    this.fireAnimationEvent('table-chat-bubble-show', result)
  }

  return result
}

export default {
  requestMethod: chatRequest,
  responseHandlers: [
    {
      triggerAction: CHATING_REQUEST,
      processMethod: processChat,
    },
  ],
}
