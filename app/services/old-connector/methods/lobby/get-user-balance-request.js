const RESPONSE_TIMEOUT = 15000

async function getUserBalanceRequest(session) {
  const request = {
    type: 'BalanceRefreshRequest',
    classObj: {
      userId: session.userId,
      sessionId: session.sessionId,
      gameType: 1,
    },
  }

  const responseTimeout = setTimeout(() => {
    return new Error('getBalance request timed out')
  }, RESPONSE_TIMEOUT)

  return await this.lobbySocket.emitAsync('request', request, (err, data) => {
    clearTimeout(responseTimeout)
    if (err) {
      console.error('Error: ', err)
      return err
    }
  })
}

export default {
  requestMethod: getUserBalanceRequest,
}
