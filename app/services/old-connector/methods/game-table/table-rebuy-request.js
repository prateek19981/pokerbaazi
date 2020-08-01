async function tableRebuyRequest(roomId) {
  const request = {
    type: 'RebuyRequest',
    classObj: {
      roomId: roomId,
      sessionId: this.session.sessionId,
      gameType: 1,
    },
  }

  await this.socket.emitAsync('request', request, (err, data) => {
    if (err) {
      console.error('Error from method', err)
      return err
    }
  })
}

export default {
  requestMethod: tableRebuyRequest,
  triggerAction: 'rebuyResponse',
}
