async function tourneyObserveTableRequest(session, tournamentId, tableId, serverId, gameType) {
  const socket = await this.getTourneySocket(session, tournamentId, serverId)
  const request = {
    type: 'TournamentObserveTableRequest',
    classObj: {
      tournamentId: '',
      tableId: tableId,
      gameType: gameType,
      userName: session.userName,
      sessionId: session.sessionId,
      userId: session.userId,
    },
  }
  await socket.emit('request', request, (err, data) => {
    if (err) {
      // console.error('Error: ', err)
      return err
    }
  })
}
export default {
  requestMethod: tourneyObserveTableRequest,
  // triggerAction: 'fetchGameResponse',
  // responseHandlers: [
  //   {
  //     processMethod: waitingListResponseHandler,
  //     mobxEventName: 'waitListStatus',
  //   },
  // ],
}
