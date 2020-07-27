const timeOut = 5000
async function logout() {
  const request = {
    type: 'LogoutRequest',
    classObj: {
      userId: this.session.userId,
      sessionId: this.session.sessionId,
      gameType: 1,
    },
  }
  const timeout = setTimeout(() => {
    return new Error('Logout request timed out')
  }, timeOut)

  await this.lobbySocket.emit('request', request, (err, data) => {
    clearTimeout(timeout)
    if (err) return err
    try {
      const parsed = JSON.parse(data)
      this.session = null
      this.emit('logOutResponse', parsed)
    } catch (err) {
      console.error('Error parsing LogoutRequest response: ', err)
      return err
    }
  })
}
export default {
  requestMethod: logout,
  // triggerAction: 'fetchGameResponse',
  // responseHandlers: [
  //   {
  //     processMethod: waitingListResponseHandler,
  //     mobxEventName: 'waitListStatus',
  //   },
  // ],
}
