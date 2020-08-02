// TODO: Remove following when done:
// @ts-nocheck

async function tableAutoReBuyTargetRequest(roomId) {
  const request = {
    type: 'AutoRebuyTargetRequest',
    classObj: {
      rebuyTarget: 1,
      doubleRebuy: true,
      roomId: roomId,
      sessionId: this.session.sessionId,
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
  requestMethod: tableAutoReBuyTargetRequest,
  triggerAction: 'autoRebuyTargetResponse',
}
