async function straddleRequest(session, roomId, straddle) {
  const request = {
    type: 'StraddleRequest',
    classObj: {
      straddle: straddle,
      roomId: roomId,
      sessionId: session.sessionId,
      gameType: 1,
    },
  }
  await socket.emit('request', request, (err, data) => {
    if (err) {
      console.error('Error from straddleRequest', err)
      return err
    }

    try {
      this.emit('straddle', [{ straddle: true }])
    } catch (err) {
      console.error('Error: ', err)
    }
  })
}
export default {
  requestMethod: straddleRequest,
  triggerAction: 'straddleResponse',
  responseHandlers: [
    // {
    //   processMethod: waitingListResponseHandler,
    //   mobxEventName: 'waitListStatus',
    // },
  ],
}
