import { LobbyConnector } from '@services'

function processUserTourneyTableList(this: LobbyConnector, response) {
  let data = null

  if (response) {
    data = !(response.maxPlayers > 8) ? [{
      id: this.parseString(response.id),
      roomId: this.parseInt(response.id),
      gameId: this.parseInt(response.gameId),
      tournamentId: this.parseInt(response.tournamentId),
      serverId: this.parseInt(response.serverId),
      lobbyId: this.parseInt(response.lobbyId),
      gameType: this.parseInt(response.gameType),
      serverURL: this.parseString(response.serverURL),
    }] : []
  }

  this.emit('userTourneyTableList', data)
}

export default {
  responseHandlers: [{
    triggerAction: 'TournamentTableStartResponse',
    processMethod: processUserTourneyTableList,
  }]
}
