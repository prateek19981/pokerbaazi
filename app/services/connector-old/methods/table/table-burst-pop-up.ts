async function tableBurstPopUpRequest(roomId) {
  const request = {
    type: 'BurstPopupRequest',
    classObj: {
      roomId: roomId,
      sessionId: this.session.sessionId,
      gameType: 1,
    },
  }

  await this.socket.emitAsync('request', request, (err, data) => {
    if (err) {
      return err
    }

    try {
      this.emit('burstPopUpResponse', JSON.parse(data))
    } catch (err) {
      console.error('Error at burstPopUp: ', err)
      return err
    }
  })
}

export default {
  requestMethod: tableBurstPopUpRequest,
  triggerAction: 'burstPopUpResponse',
}
