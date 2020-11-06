import { LobbyConnector } from '@services'

function processUserTourneyTableList(this: LobbyConnector, response) {
  let data = null

  if (response) {
    data = !(response.maxPlayers > 8) ? [{
      id: response.id + '',
      roomId: response.id,
      gameId: response.gameId,
      tournamentId: response.tournamentId,
      serverId: +response.serverId,
      lobbyId: response.lobbyId,
      gameType: response.gameType,
      serverURL: response.serverURL,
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
