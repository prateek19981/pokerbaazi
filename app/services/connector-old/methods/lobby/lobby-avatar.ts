const RESPONSE_TIMEOUT = 15000

async function avatarRequest(session, avatarNumber) {
  const request = {
    type: 'AvatarRequest',
    classObj: {
      avatarNumber: avatarNumber,
      userId: session.userId,
      sessionId: session.sessionId,
      gameType: 1,
    },
  }

  return await this.lobbySocket.emitAsync('request', request, (err, data) => {
    if (err) {
      return err
    }

    try {
      this.emit('avatarResponse', JSON.parse(data))
    } catch (err) {
      console.warn('Error: ', err)
      return err
    }
  })
}

export default {
  requestMethod: avatarRequest,
}
