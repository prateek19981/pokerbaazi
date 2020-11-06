function getRefreshedTourneyList(data) {

  const result = []
  const source = data.roomRefreshList

  for (const value of Object.values(source)) {
    for (const tourneyId of Object.values(value)) {
      result.push({
        playerCount: tourneyId.tournamentPlayerCount,
        winAmount: tourneyId.tournamentWinAmount,
        status: tourneyId.tournamentStatus,
        type: tourneyId.subTabDetails,
        tournamentId: tourneyId.id,
      })
    }
  }

  return result
}

export default {
  responseHandlers: [{
    triggerAction: 'TournamentRoomRefreshResponse',
    mobxEventName: 'refreshTourneyList',
    processMethod: getRefreshedTourneyList,
  }]
}
