async function tableStraddleRequest(roomId, straddle) {
  const request = {
    type: 'StraddleRequest',
    classObj: {
      straddle: straddle,
      roomId: roomId,
      sessionId: this.session.sessionId,
      gameType: 1,
    },
  }

  await this.socket.emitAsync('request', request, (err, data) => {
    if (err) {
      console.error('Error from straddleRequest', err)
      return err
    }

    try {
      this.emit('straddle', [{ straddle: true }])
    } catch (err) {
      console.error('Error: ', err)
    }
  })
}

export default {
  requestMethod: tableStraddleRequest,
  triggerAction: 'straddleResponse',
}
