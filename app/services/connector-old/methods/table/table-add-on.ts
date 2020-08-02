// TODO: Remove following when done:
// @ts-nocheck

async function tableAddOnRequest(roomId) {
  const request = {
    type: 'AddonRequest',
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
  requestMethod: tableAddOnRequest,
  triggerAction: 'addOnResponse',
}
