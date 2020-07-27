async function tourneyJoinTable(session, tournamentId, gameType) {
  const request = {
    type: 'TournamentJoinNowTableRequest',
    classObj: {
      tournamentId: tournamentId,
      gameType: gameType,
      userId: session.userId,
      userName: session.userName,
      sessionId: session.sessionId,
    },
  }
  await this.lobbySocket.emit('request', request, (err, data) => {
    if (err) {
      return err
    }

    try {
      this.emit('TournamentJoinNowTableResponse', JSON.parse(data))
    } catch (err) {
      console.error('Error: ', err)
      return err
    }
  })
}
export default {
  requestMethod: tourneyJoinTable,
  // triggerAction: 'fetchGameResponse',
  // responseHandlers: [
  //   {
  //     processMethod: waitingListResponseHandler,
  //     mobxEventName: 'waitListStatus',
  //   },
  // ],
}
