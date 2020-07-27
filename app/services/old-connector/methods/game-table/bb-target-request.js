async function BBTargetRequest(session, roomId) {
  const request = {
    type: 'BBTargetRequest',
    classObj: {
      bbTarget: 1,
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
  requestMethod: BBTargetRequest,
  triggerAction: 'BBTargetResponse',
  responseHandlers: [
    // {
    //   processMethod: waitingListResponseHandler,
    //   mobxEventName: 'waitListStatus',
    // },
  ],
}
