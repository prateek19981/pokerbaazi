// TODO: Remove following when done:
// @ts-nocheck

async function tableAutoAddOnTargetRequest(roomId) {
  const request = {
    type: 'AutoAddonTargetRequest',
    classObj: {
      addonTarget: 1,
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
  requestMethod: tableAutoAddOnTargetRequest,
  triggerAction: 'autoAddOnTargetResponse',
}
