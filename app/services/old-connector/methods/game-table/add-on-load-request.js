async function addOnLoadRequest(session, roomId, index) {
  const request = {
    type: 'AddonLoadRequest',
    classObj: {
      tableIndex: 1,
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
  requestMethod: addOnLoadRequest,
  triggerAction: 'addOnLoadResponse',
}
