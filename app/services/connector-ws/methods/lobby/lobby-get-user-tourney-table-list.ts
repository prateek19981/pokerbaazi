const userTourneyTableListHandler = response => {
  if (!response) return null

  if (response && response.tableDetails) {
    return response.tableDetails.map(table => ({
      id: table.tableId + '',
      roomId: table.tableId,
      gameId: table.gameId,
      tournamentId: table.tournamentId,
      serverId: +table.serverId,
      lobbyId: table.lobbyId,
      gameType: table.gameType,
      serverURL: table.serverURL,
    }))
  }
  if (!response) return null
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
