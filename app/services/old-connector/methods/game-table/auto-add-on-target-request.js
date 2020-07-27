async function autoAddOnTargetRequest(session, roomId) {
  const request = {
    type: 'AutoAddonTargetRequest',
    classObj: {
      addonTarget: 1,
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
  requestMethod: autoAddOnTargetRequest,
  triggerAction: 'autoAddOnTargetResponse',
  responseHandlers: [
    // {
    //   processMethod: waitingListResponseHandler,
    //   mobxEventName: 'waitListStatus',
    // },
  ],
}
