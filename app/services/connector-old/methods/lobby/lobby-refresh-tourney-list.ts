function refreshTourneyListHandler(data) {
  const result = []
  const source = data.classObj.roomRefreshList
  for (const tournamentList of Object.values(source)) {
    // @ts-ignore
    tournamentList.forEach(details => {
      result.push({
        maxPlayers: details.tournamentMaxPlayers,
        name: details.tournamentName,
        playerCount: details.tournamentPlayerCount,
        winAmount: details.tournamentWinAmount,
        startTime: details.tournamentStartTime,
        featured: !!details.featured,
        roomId: details.id,
        type: details.subTabDetails,
        gameType: details.gameType,
        buyIn: details.buyIn,
        regStartTime: details.regStartTime,
        regEndTime: details.regEndTime,
        serverURL: details.serverURL,
        serverId: details.serverURL,
        lobbyId: details.lobbyId,
        gameId: details.gameId,
        coinType: details.coinType,
        status: details.tournamentStatus,
        isRebuy: !!details.isRebuy,
        isAddon: !!details.isAddon,
        multiDay: details.multiDay,
        bpt: !!details.bpt,
        winTheButtons: !!details.winTheButton,
        timerTournament: !!details.timerTournament,
        parentTournamentId: details.parentTournamentId,
        bountyTournament: !!details.bountyTournament,
      })
    })
  }

  return result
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
