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

  try {
    const response = await this._socket.emitAsync('request', request)
    this.emit('avatarResponse', response)
  } catch (err) {
    console.error('Error at updateUserAvatar: ', err)
    return err
  }
}

export default {
  requestMethod: updateUserAvatar,
}
