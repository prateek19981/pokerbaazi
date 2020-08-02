// TODO: Remove following when done:
// @ts-nocheck

async function tableBbTargetRequest(roomId) {
  const request = {
    type: 'BBTargetRequest',
    classObj: {
      bbTarget: 1,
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
  requestMethod: tableBbTargetRequest,
  triggerAction: 'BBTargetResponse',
}
