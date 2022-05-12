import * as RNFS from 'react-native-fs'

import { CHATING_REQUEST } from '../sfs-connector-methods'
import { RoomHandler } from '../../connector'
import { Logger } from '@baazi-games/rn-services-logger'
import { sfsLoginDetails } from '../../sfs-login-details'

function getMessagePath(voiceMessage, username) {
  if (voiceMessage) {
    const path = `${RNFS.DocumentDirectoryPath}/${username}-${Date.now()}.aac`
    RNFS.writeFile(path, voiceMessage, 'base64').then()
    return path
  }
  return null
}

function getUserName(this: RoomHandler, params) {
  let userName = params.userName

  if (params.userName === 'You') {
    userName = sfsLoginDetails.username
  }
  return userName
}

function getCurrentUserSeatId(this: RoomHandler, params: any) {
  const list = this.userList || []
  const userName = getUserName.call(this, params)
  const user = list.find((_user) => _user.username === userName)

  return { seatId: user.seatId, userId: user.userId }
}

function chatMessageInfo(this: RoomHandler, params: any) {
  const result = {
    username: null,
    avatarId: null,
    seatId: null,
    userId: null,
    message: null,
    replyUsername: null,
    replyMessage: null,
    path: null,
    replyMessageType: null,
    voiceDuration: null,
  }
  const { seatId, userId } = getCurrentUserSeatId.call(this, params)
  result.username = this.parseString(params.userName)
  result.message = this.parseString(params.message)
  result.replyUsername = this.parseString(params.replyToUsername)
  result.replyMessage = this.parseString(params.replyToMessage)
  result.replyMessageType = this.parseString(params.replyToMessageType)
  result.avatarId = this.parseInt(params.avatarNumber)
  result.seatId = this.parseInt(seatId)
  result.userId = this.parseInt(userId)
  result.path = getMessagePath(params.voiceMessage, params.userName)
  result.voiceDuration = this.parseInt(params.voiceDuration)

  return result
}

async function processChat(this: RoomHandler, params) {
  const result = { chatMessage: {}, gameHandId: null, timestamp: 0 }

  result.chatMessage = chatMessageInfo.call(this, params)
  result.gameHandId = this.parseInt(this.gameHandId)
  result.timestamp = null

  this.fireAnimationEvent('table-chat-message', result)

  if (this.parseBool(params.chatBubble)) {
    result.timestamp = params.timestamp

    this.fireAnimationEvent('table-chat-bubble-show', result)
  }

  return result
}

async function sendChatMessage(this: RoomHandler, chatData) {
  const {
    message = '',
    type = 'TEXT',
    replyToMessageType = '',
    replyToUsername = '',
    replyToMessage = '',
    voiceMessage = '',
    voiceDuration = 0,
  } = chatData
  try {
    const params = {
      message: message,
      type: type,
      replyToMessageType: replyToMessageType,
      replyToUsername: replyToUsername,
      replyToMessage: replyToMessage,
      voiceMessage: voiceMessage,
      voiceDuration: voiceDuration,
    }

    const response: any = await this.emitAsync(
      CHATING_REQUEST,
      params,
      this.room._name,
      [
        {
          triggerAction: CHATING_REQUEST,
          processMethod: processChat,
        },
      ],
      10000,
    )

    return response
  } catch (err) {
    Logger.error(err)
  }
}

export default {
  requestMethod: sendChatMessage,
  responseHandlers: [
    {
      triggerAction: CHATING_REQUEST,
      processMethod: processChat,
    },
  ],
}
