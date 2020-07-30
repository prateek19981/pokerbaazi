async function quitTableRequest(roomId, index) {
  const request = {
    type: 'QuitTableRequest',
    classObj: {
      roomId: roomId,
      sessionId: this.session.sessionId,
      gameType: 1,
    },
  }

  this.gameSockets[index].emit('request', request, (err, data) => {
    if (err) {
      console.error('Error: ', err)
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
}
