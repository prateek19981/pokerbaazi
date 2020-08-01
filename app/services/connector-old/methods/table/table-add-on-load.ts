async function tableAddOnLoadRequest(session, roomId) {
  const request = {
    type: 'AddonLoadRequest',
    classObj: {
      tableIndex: 1,
      roomId: roomId,
      sessionId: session.sessionId,
      gameType: 1,
    },
  }

  await this.socket.emitAsync('request', request, (err, data) => {
    if (err) {
      return err
    }
  })
}

export default {
  requestMethod: tableAddOnLoadRequest,
  triggerAction: 'addOnLoadResponse',
}
