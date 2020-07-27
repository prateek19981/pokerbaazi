async function advancePlayerActionRequest(session, roomId, checkKey, betAmount) {
  const request = {
    type: 'AdvancedCheckUpdateAction',
    classObj: {
      checkKey: checkKey,
      betAmount: betAmount,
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
  requestMethod: advancePlayerActionRequest,
  triggerAction: 'advancePlayerActionResponse',
  responseHandlers: [
    // {
    //   processMethod: waitingListResponseHandler,
    //   mobxEventName: 'waitListStatus',
    // },
  ],
}
