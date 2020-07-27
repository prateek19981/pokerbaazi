async function addOnRequest(session, roomId) {
  const request = {
    type: 'AddonRequest',
    classObj: {
      roomId: roomId,
      sessionId: session.sessionId,
      gameType: 1,
    },
  }
  socket.emit('request', request, (err, data) => {
    if (err) {
      console.error('Error from method', err)
      return err
    }
  })
}
export default {
  requestMethod: addOnRequest,
  triggerAction: 'addOnResponse',
  responseHandlers: [
    // {
    //   processMethod: waitingListResponseHandler,
    //   mobxEventName: 'waitListStatus',
    // },
  ],
}
