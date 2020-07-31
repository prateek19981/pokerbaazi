async function playerTourneyTableDetailsRequest(roomId) {
  const request = {
    type: 'PlayerTournamentTableDetailsRequest',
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
  requestMethod: playerTourneyTableDetailsRequest,
}
