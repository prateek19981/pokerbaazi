async function rebuyLoadRequest(session, roomId) {
  const request = {
    type: 'RebuyLoadRequest',
    classObj: {
      tableIndex: 1,
      roomId: roomId,
      sessionId: session.sessionId,
      gameType: 1,
    },
  }
  socket.emit('request', request, (err, data) => {
    if (err) {
      console.error('Error from rebuyLoadRequest', err)
      return err
    }
  })
}
export default {
  requestMethod: rebuyLoadRequest,
  triggerAction: 'rebuyLoadResponse',
  responseHandlers: [
    // {
    //   processMethod: waitingListResponseHandler,
    //   mobxEventName: 'waitListStatus',
    // },
  ],
}
