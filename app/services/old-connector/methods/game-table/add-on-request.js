async function addOnRequest(session, roomId, index) {
  const request = {
    type: 'AddonRequest',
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
  requestMethod: addOnRequest,
  triggerAction: 'addOnResponse',
}
