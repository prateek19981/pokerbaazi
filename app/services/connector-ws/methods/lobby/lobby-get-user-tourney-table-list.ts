import { LobbyConnector } from '@services'

function userTourneyTableListHandler(this: LobbyConnector, response) {

  const tables: any = []
  if (response && response.tableDetails) {
    response.tableDetails.forEach(table => !(table.maxPlayers > 8) &&
        tables.push({
          id: this.parseString(table.tableId),
          roomId: this.parseInt(table.tableId),
          gameId: this.parseInt(table.gameId),
          tournamentId: this.parseInt(table.tournamentId),
          serverId: this.parseInt(table.serverId),
          lobbyId: this.parseInt(table.lobbyId),
          gameType: this.parseInt(table.gameType),
          serverURL: this.parseString(table.serverURL),
        })
    )

    return tables
  }

  return null

}

export default {
  responseHandlers: [{
    triggerAction: 'TournamentGamePlayedTablesResponse',
    mobxEventName: 'userTourneyTableList',
    processMethod: userTourneyTableListHandler,
  }]
}
