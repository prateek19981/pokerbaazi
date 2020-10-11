const userTourneyTableListHandler = response => {

  const tables: any = []
  if (response && response.tableDetails) {
    response.tableDetails.forEach(table => !(table.maxPlayers > 8) &&
        tables.push({
          id: table.tableId + '',
          roomId: table.tableId,
          gameId: table.gameId,
          tournamentId: table.tournamentId,
          serverId: +table.serverId,
          lobbyId: table.lobbyId,
          gameType: table.gameType,
          serverURL: table.serverURL,
        })
    )
    return tables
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
