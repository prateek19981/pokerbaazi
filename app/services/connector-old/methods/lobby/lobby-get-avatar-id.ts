import { LobbyConnector } from '../../connector'

async function getAvatarId(this: LobbyConnector, avatarNumber, gameType) {
  const request = {
    type: 'AvatarRequest',
    classObj: {
      avatarNumber: avatarNumber,
      userId: this._session.USER_ID,
      sessionId: this._session.SESSION_ID,
      gameType: gameType,
    },
  }

  try {
    const response = await this._socket.emitAsync('request', request)
    this.emit('avatarResponse', response)
  } catch (err) {
    console.error('Error at getAvatarId: ', err)
    return err
  }
}

export default {
  requestMethod: getAvatarId,
}
