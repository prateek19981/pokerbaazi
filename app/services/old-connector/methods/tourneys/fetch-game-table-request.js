async function fetchGameTableRequest(session, lobbyId, gameId, gameType) {
  const request = {
    type: 'TableRequest',
    classObj: {
      lobbyId: lobbyId,
      gameId: gameId,
      gameType: gameType,
      sessionId: session.sessionId,
      userId: session.userId,
    },
  }

  await this.tourneySocket.emit('request', request, (err, data) => {
    if (err) {
      // console.error('Error: ', err)
      return err
    }

    try {
      return JSON.parse(data)
    } catch (err) {
      console.error('Error: ', err)
    }
  })
}
export default {
  requestMethod: fetchGameTableRequest,
  // triggerAction: 'fetchGameResponse',
  // responseHandlers: [
  //   {
  //     processMethod: waitingListResponseHandler,
  //     mobxEventName: 'waitListStatus',
  //   },
  // ],
}
