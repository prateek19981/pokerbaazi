async function burstPopUpRequest(session, roomId) {
  const request = {
    type: 'BurstPopupRequest',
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

    try {
      this.emit('burstPopUpResponse', JSON.parse(data))
    } catch (err) {
      // console.error('Error: ', err)
    }
  })
}
export default {
  requestMethod: burstPopUpRequest,
  triggerAction: 'burstPopUpResponse',
  responseHandlers: [
    // {
    //   processMethod: waitingListResponseHandler,
    //   mobxEventName: 'waitListStatus',
    // },
  ],
}
