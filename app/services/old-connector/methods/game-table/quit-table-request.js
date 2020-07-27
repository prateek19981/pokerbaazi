async function quitTableRequest(session, roomId) {
  const request = {
    type: 'QuitTableRequest',
    classObj: {
      roomId: roomId,
      sessionId: session.sessionId,
      gameType: 1,
    },
  }

  socket.emit('request', request, (err, data) => {
    if (err) {
      // console.error('Error: ', err)
      return err
    }

    try {
      this.emit('quitTable', [{ isSuccess: true }])
    } catch (err) {
      console.error('Error: ', err)
    }
  })
}
export default {
  requestMethod: quitTableRequest,
  triggerAction: 'quitTableResponse',
  responseHandlers: [
    // {
    //   processMethod: waitingListResponseHandler,
    //   mobxEventName: 'waitListStatus',
    // },
  ],
}
