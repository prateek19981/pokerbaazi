async function autoRebuyTargetRequest(session, roomId) {
  const request = {
    type: 'AutoRebuyTargetRequest',
    classObj: {
      rebuyTarget: 1,
      doubleRebuy: true,
      roomId: roomId,
      sessionId: session.sessionId,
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
  requestMethod: autoRebuyTargetRequest,
  triggerAction: 'autoRebuyTargetResponse',
  responseHandlers: [
    // {
    //   processMethod: waitingListResponseHandler,
    //   mobxEventName: 'waitListStatus',
    // },
  ],
}
