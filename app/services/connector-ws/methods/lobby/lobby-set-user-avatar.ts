import { LobbyConnector } from '../../connector'

async function setUserAvatar(this: LobbyConnector, avatarId: number) {
  const session = this.getSession()

  const response: any = await this.emitAsync(
    'AvatarRequest', {
      userId: session.USER_ID,
      sessionId: session.SESSION_ID,
      avatarNumber: avatarId,
      gameType: 1,
    }
  )

  return response.classObj
}

export default {
  requestMethod: setUserAvatar,
}
