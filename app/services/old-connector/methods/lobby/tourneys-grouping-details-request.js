async function getMyRegTourneyGroupingDetails() {
  const socket = await this.getLobbySocket()

  const request = {
    type: 'MyRegTournamentGroupingDetailsRequest',
    classObj: {
      lobbyId: 2,
      sessionId: this.session.sessionId,
      userId: this.session.userId,
      gameType: 1,
    },
  }
  return await this.socket.emitAsync('request', request, (err, data) => {
    if (err) {
      return err
    }
  })
}

export default {
  requestMethod: getMyRegTourneyGroupingDetails,
}
