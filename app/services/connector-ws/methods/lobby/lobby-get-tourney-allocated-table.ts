import { LobbyConnector } from '@services'

function userTourneyAllocatedTableHandler(this: LobbyConnector, response) {
  if (response) {
    return !(response.maxPlayers > 8) ? [{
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

  return null
}

export default {
  responseHandlers: [{
    triggerAction: 'TournamentTableStartResponse',
    mobxEventName: 'userTourneyTableList',
    processMethod: userTourneyAllocatedTableHandler,
  }]
}
