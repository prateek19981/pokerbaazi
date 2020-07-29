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
  this.gameSockets[index].emit('request', request, (err, data) => {
    if (err) {
      return err
    }
  })
}
export default {
  requestMethod: autoAddOnTargetRequest,
  triggerAction: 'autoAddOnTargetResponse',
}
