async function addOnLoadRequest(session, roomId) {
  const request = {
    type: 'AddonLoadRequest',
    classObj: {
      tableIndex: 1,
      roomId: roomId,
      sessionId: session.sessionId,
      gameType: 1,
    },
  }
  socket.emit('request', request, (err, data) => {
    if (err) {
      // console.error('Error from method', err)
      return err
    }
  })
}
export default {
  requestMethod: addOnLoadRequest,
  triggerAction: 'addOnLoadResponse',
  responseHandlers: [
    // {
    //   processMethod: waitingListResponseHandler,
    //   mobxEventName: 'waitListStatus',
    // },
  ],
}
