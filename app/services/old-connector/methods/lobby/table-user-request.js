async function tableUserRequest(session, lobbyId, gameType, gameId) {
  const request = {
    type: 'userPlayedTableRequest',
    classObj: {
      sessionId: session.sessionId,
      userId: session.userId,
      gameType: gameType,
      lobbyId: lobbyId,
      gameId: gameId,
    },
  }

  await this.lobbySocket.emit('request', request, (err, data) => {
    if (err) {
      return err
    }
  })
}
export default {
  requestMethod: tableUserRequest,
  // triggerAction: 'fetchGameResponse',
  // responseHandlers: [
  //   {
  //     processMethod: waitingListResponseHandler,
  //     mobxEventName: 'waitListStatus',
  //   },
  // ],
}
