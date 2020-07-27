const timeOut = 15000
async function getAvatar(session, avatarNumber) {
  const request = {
    type: 'AvatarRequest',
    classObj: {
      avatarNumber: avatarNumber,
      userId: session.userId,
      sessionId: session.sessionId,
      gameType: 1,
    },
  }
  const timeout = setTimeout(() => {
    new Error('getAvatar request timed out')
  }, timeOut)

  await this.lobbySocket.emit('request', request, (err, data) => {
    clearTimeout(timeout)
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
  requestMethod: getAvatar,
  // triggerAction: 'fetchGameResponse',
  // responseHandlers: [
  //   {
  //     processMethod: waitingListResponseHandler,
  //     mobxEventName: 'waitListStatus',
  //   },
  // ],
}
