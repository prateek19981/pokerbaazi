// TODO: Remove following when done:
// @ts-nocheck

async function tableAdvancePlayerActionRequest(roomId, checkKey, betAmount) {
  const request = {
    type: 'AdvancedCheckUpdateAction',
    classObj: {
      checkKey: checkKey,
      betAmount: betAmount,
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
  requestMethod: tableAdvancePlayerActionRequest,
  triggerAction: 'advancePlayerActionResponse',
}
