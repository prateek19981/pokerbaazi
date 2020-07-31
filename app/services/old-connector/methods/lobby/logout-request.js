const RESPONSE_TIMEOUT = 5000

async function logout() {
  const request = {
    type: 'LogoutRequest',
    classObj: {
      userId: this.session.userId,
      sessionId: this.session.sessionId,
      gameType: 1,
    },
  }

  const responseTimeout = setTimeout(() => {
    console.error('Logout request timed out: ', RESPONSE_TIMEOUT)
  }, RESPONSE_TIMEOUT)

  return await this.lobbySocket.emitAsync('request', request, (err, data) => {
    clearTimeout(responseTimeout)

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
}
