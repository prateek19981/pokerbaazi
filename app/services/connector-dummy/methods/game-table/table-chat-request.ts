import * as RNFS from 'react-native-fs'

import { DummyRoomHandler } from '../../connector'
import { CHATING_REQUEST } from '../dummy-connector-methods'

function getMessagePath(voiceMessage, username) {
  if (voiceMessage) {
    const path = `${RNFS.DocumentDirectoryPath}/${username}-${Date.now()}.aac`
    RNFS.writeFile(path, voiceMessage, 'base64').then()
    return path
  }
  return null
}

function getUserName(this: DummyRoomHandler, params) {
  let userName = params.userName

  if (params.userName === 'You') {
    userName = this.currentUser
  }
  return userName
}

function getCurrentUserSeatId(this: DummyRoomHandler, params: any) {
  const list = this.userList || []
  const userName = getUserName.call(this, params)
  const user = list.find((_user) => _user.username === userName)

  if (user) {
    return { seatId: user.seatId, userId: user.userId }
  }

  return { seatId: -1, userId: 0 }
}

function chatMessageInfo(this: DummyRoomHandler, params: any) {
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
    timestamp: Date.now()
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

async function processChat(this: DummyRoomHandler, params) {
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

export default {
  responseHandlers: [
    {
      triggerAction: CHATING_REQUEST,
      processMethod: processChat,
    },
  ],
}
