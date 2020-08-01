async function tableRebuyButtonRequest(roomId) {
  const request = {
    type: 'RebuyAutoButtonRequest',
    classObj: {
      finalRebuy: true,
      doubleRebuy: false,
      leaveTourne: false,
      roomId: roomId,
      sessionId: this.session.sessionId,
      gameType: 1,
    },
  }

  await this.socket.emitAsync('request', request, (err, data) => {
    if (err) {
      console.error('Error from rebuyButtonRequest', err)
      return err
    }
  })
}

export default {
  requestMethod: tableRebuyButtonRequest,
  triggerAction: 'rebuyButtonResponse',
}
