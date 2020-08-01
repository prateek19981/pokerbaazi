const extractInfo = () => {
  const res = {}
  res.runItTwice = true
  return res
}

async function tableRunItTwiceRequest(session, roomId, runItTwice) {
  const request = {
    type: 'RunItTwiceRequest',
    classObj: {
      runItTwice: runItTwice,
      roomId: roomId,
      sessionId: session.sessionId,
      gameType: 1,
    },
  }

  await this.socket.emitAsync('request', request, (err, data) => {
    if (err) {
      console.error('Error from runItTwiceRequest', err)
      return err
    }

    try {
      this.emit('rit', extractInfo())
    } catch (err) {
      console.error('Error: ', err)
    }
  })
}

export default {
  requestMethod: tableRunItTwiceRequest,
  triggerAction: 'runItTwiceResponse',
}
