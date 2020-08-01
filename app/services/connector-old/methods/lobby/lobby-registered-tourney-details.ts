async function registeredTourneyDetailsRequest(lobbyId, gameType) {
  const request = {
    type: 'MyRegTournamentGroupingDetailsRequest',
    classObj: {
      lobbyId: lobbyId,
      sessionId: this.session.sessionId,
      userId: this.session.userId,
      gameType: gameType,
    },
  }
  return await this.socket.emitAsync('request', request, (err, data) => {
    if (err) {
      return err
    }

    try {
      this.emit('registeredTourneyDetailsResponse', JSON.parse(data))
    } catch (err) {
      console.error('Error parsing getMyRegTourneyGroupingDetails response: ', err)
      return err
    }
  })
}

export default {
  requestMethod: registeredTourneyDetailsRequest,
}
