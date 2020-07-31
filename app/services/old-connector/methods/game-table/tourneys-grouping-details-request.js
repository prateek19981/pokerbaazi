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
  this.gameSockets[index].emit('request', request, (err, data) => {
    if (err) {
      return err
    }
  })
}
export default {
  requestMethod: getMyRegTourneyGroupingDetails,
}
