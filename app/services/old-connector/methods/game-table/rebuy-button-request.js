async function rebuyButtonRequest(session, roomId) {
  const request = {
    type: 'RebuyAutoButtonRequest',
    classObj: {
      finalRebuy: true,
      doubleRebuy: false,
      leaveTourne: false,
      roomId: roomId,
      sessionId: session.sessionId,
      gameType: 1,
    },
  }
  socket.emit('request', request, (err, data) => {
    if (err) {
      console.error('Error from rebuyButtonRequest', err)
      return err
    }
  })
}
export default {
  requestMethod: rebuyButtonRequest,
  triggerAction: 'rebuyButtonResponse',
  responseHandlers: [
    // {
    //   processMethod: waitingListResponseHandler,
    //   mobxEventName: 'waitListStatus',
    // },
  ],
}
