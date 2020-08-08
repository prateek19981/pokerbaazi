function refreshTourneyListHandler(data) {
  const res = []
  const details = data.roomRefreshList
  for (const value of Object.values(details)) {
    for (const tourneyId of Object.values(value)) {
      res.push({
        playerCount: tourneyId.tournamentPlayerCount,
        winAmount: tourneyId.tournamentWinAmount,
        status: tourneyId.tournamentStatus,
        type: tourneyId.subTabDetails,
        tournamentId: tourneyId.id,
      })
    }
  }
  return res
}

export default {
  triggerAction: 'TournamentRoomRefreshResponse',
  responseHandlers: [
    {
      processMethod: refreshTourneyListHandler,
      mobxEventName: 'refreshTourneyList',
    },
  ],
}
