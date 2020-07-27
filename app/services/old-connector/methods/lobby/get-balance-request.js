const timeOut = 15000
async function getBalanceRequest(session) {
  const request = {
    type: 'BalanceRefreshRequest',
    classObj: {
      userId: session.userId,
      sessionId: session.sessionId,
      gameType: 1,
    },
  }
  const timeout = setTimeout(() => {
    return new Error('getBalance request timed out')
  }, timeOut)
  await this.lobbySocket.emit('request', request, (err, data) => {
    clearTimeout(timeout)
    if (err) {
      console.error('Error: ', err)
      return err
    }
  })
}
export default {
  requestMethod: getBalanceRequest,
  // triggerAction: 'fetchGameResponse',
  // responseHandlers: [
  //   {
  //     processMethod: waitingListResponseHandler,
  //     mobxEventName: 'waitListStatus',
  //   },
  // ],
}
