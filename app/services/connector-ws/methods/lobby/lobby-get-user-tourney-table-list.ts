import { LobbyConnector } from '@services'

function processUserTourneyTableListHandler(this: LobbyConnector, response) {
  const data: any = []

  if (response && response.tableDetails) {
    response.tableDetails.forEach(table => !(this.parseInt(table.maxPlayers) > 8) &&
      data.push({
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
  }

  this.emit('auto-user-tourney-table-list', data)
}

export default {
  responseHandlers: [{
    triggerAction: 'TournamentGamePlayedTablesResponse',
    processMethod: processUserTourneyTableListHandler
  }]
}
