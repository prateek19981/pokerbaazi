const userTourneyTableListHandler = response => {
  if (response && response.tableDetails) {
    return response.tableDetails.filter(table => {
      return !(table.maxPlayers > 8)
        ? {
          id: table.tableId + '',
          roomId: table.tableId,
          gameId: table.gameId,
          tournamentId: table.tournamentId,
          serverId: +table.serverId,
          lobbyId: table.lobbyId,
          gameType: table.gameType,
          serverURL: table.serverURL,
        }
        : false
    })
  }

  return null
}

export default {
  triggerAction: 'TournamentGamePlayedTablesResponse',
  responseHandlers: [
    {
      processMethod: userTourneyTableListHandler,
      mobxEventName: 'userTourneyTableList',
    },
  ],
}
