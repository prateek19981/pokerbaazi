async function scheduleTourneyRequest(session, action, tournamentId, serverId, gameType) {
  const socket = await this.getTourneySocket(session, tournamentId, serverId)

  const request = {
    type: 'ScheduledTournmentRegRequest',
    classObj: {
      action: action,
      tournamentId: tournamentId,
      gameType: gameType,
      userId: session.userId,
      sessionId: session.sessionId,
    },
  }
  await socket.emit('request', request, (err, data) => {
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
// namespace ws/serverId:TournamentIdTD
export default {
  requestMethod: scheduleTourneyRequest,
  // triggerAction: 'fetchGameResponse',
  // responseHandlers: [
  //   {
  //     processMethod: waitingListResponseHandler,
  //     mobxEventName: 'waitListStatus',
  //   },
  // ],
}
