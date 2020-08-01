async function tableRebuyLoadRequest(roomId) {
  const request = {
    type: 'RebuyLoadRequest',
    classObj: {
      tableIndex: 1,
      roomId: roomId,
      sessionId: this.session.sessionId,
      gameType: 1,
    },
  }

  await this.socket.emitAsync('request', request, (err, data) => {
    if (err) {
      console.error('Error from rebuyLoadRequest', err)
      return err
    }
  })
}

export default {
  requestMethod: tableRebuyLoadRequest,
  triggerAction: 'rebuyLoadResponse',
}
