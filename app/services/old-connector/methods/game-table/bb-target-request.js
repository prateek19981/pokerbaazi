async function BBTargetRequest(session, roomId) {
  const request = {
    type: 'BBTargetRequest',
    classObj: {
      bbTarget: 1,
      roomId: roomId,
      sessionId: session.sessionId,
      gameType: 1,
    },
  }
  this.gameSockets[index].emit('request', request, (err, data) => {
    if (err) {
      return err
    }
  })
}
export default {
  requestMethod: BBTargetRequest,
  triggerAction: 'BBTargetResponse',
}
