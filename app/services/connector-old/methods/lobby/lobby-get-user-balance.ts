// TODO: Remove following when done:
// @ts-nocheck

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

  return await this.lobbySocket.emitAsync('request', request, (err, data) => {
    if (err) {
      console.error('Error: ', err)
      return err
    }
  })
}

export default {
  requestMethod: getUserBalanceRequest,
}
