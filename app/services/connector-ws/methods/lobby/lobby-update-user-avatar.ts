import { LobbyConnector } from '../../connector'

async function updateUserAvatar(this: LobbyConnector, avatarNumber, gameType) {
  const session = this.getSession()

  const request = {
    type: 'AvatarRequest',
    classObj: {
      avatarNumber: avatarNumber,
      userId: session.USER_ID,
      sessionId: session.SESSION_ID,
      gameType: gameType,
    },
  }

  const response = await this._socket.emitAsync('request', request)
  return response
  // this.emit('avatarResponse', response)
}

export default {
  requestMethod: updateUserAvatar,
}
