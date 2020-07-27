async function playerTourneyTableDetailsRequest(session, roomId) {
  const socket = await this.getGameSocket(session, roomId)
  const request = {
    type: 'PlayerTournamentTableDetailsRequest',
    classObj: {
      roomId: roomId,
      sessionId: session.sessionId,
      gameType: 1,
    },
  }
  socket.emit('request', request, (err, data) => {
    if (err) {
      // console.error("Error from method", err)
      return err
    }
  })
}
export default {
  requestMethod: playerTourneyTableDetailsRequest,
  // triggerAction: 'SmilyResponse',
  // responseHandlers: [
  //   {
  //     processMethod: smileyResponseHandler,
  //     mobxEventName: 'smiley',
  //   },
  // ],
}
