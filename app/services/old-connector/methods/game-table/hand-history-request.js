async function handHistoryRequest(session, roomId) {
  const request = {
    type: 'HandHistoryRequest',
    classObj: {
      roomId: roomId,
      sessionId: session.sessionId,
      gameType: 1,
    },
  }
  this.gameSockets[index].emit('request', request, (err, data) => {
    if (err) {
      console.error('Error from method', err)
      return err
    }
  })
}
export default {
  requestMethod: handHistoryRequest,
  triggerAction: 'handHistoryResponse',
}
