async function burstPopUpRequest(session, roomId) {
  const request = {
    type: 'BurstPopupRequest',
    classObj: {
      roomId: roomId,
      sessionId: session.sessionId,
      gameType: 1,
    },
  }
  this.gameSockets[index].emit('request', request, (err, data) => {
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
  requestMethod: burstPopUpRequest,
  triggerAction: 'burstPopUpResponse',
}
