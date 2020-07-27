async function getMyRegTourneyGroupingDetails(session) {
  const socket = await this.getLobbySocket(session)
  const request = {
    type: 'MyRegTournamentGroupingDetailsRequest',
    classObj: {
      lobbyId: 2,
      sessionId: session.sessionId,
      userId: session.userId,
      gameType: 1,
    },
  }
  socket.emit('request', request, (err, data) => {
    if (err) {
      return err
    }
  })
}
export default {
  requestMethod: getMyRegTourneyGroupingDetails,
  // triggerAction: 'SmilyResponse',
  // responseHandlers: [
  //   {
  //     processMethod: smileyResponseHandler,
  //     mobxEventName: 'smiley',
  //   },
  // ],
}
