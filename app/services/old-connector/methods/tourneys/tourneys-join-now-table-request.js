async function tourneyJoinNowTableRequest(session, tournamentId, serverId, gameType) {
  const socket = await this.getTourneySocket(session, tournamentId, serverId)
  const request = {
    type: 'TournamentJoinNowTableRequest',
    classObj: {
      tournamentId: tournamentId,
      gameType: gameType,
      userId: session.userId,
      userName: session.userName,
      sessionId: session.sessionId,
    },
  }
  await socket.emit('request', request, (err, data) => {
    if (err) {
      // console.error('Error: ', err)
      return err
    }
  })
}
// namespace ws/serverId:TournamentIdTD
export default {
  requestMethod: tourneyJoinNowTableRequest,
  // triggerAction: 'TournamentTableStartResponse',
  // responseHandlers: [
  //   {
  //     processMethod: waitingListResponseHandler,
  //     mobxEventName: 'waitListStatus',
  //   },
  // ],
}
