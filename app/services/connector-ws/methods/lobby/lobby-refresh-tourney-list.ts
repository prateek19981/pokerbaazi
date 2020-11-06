import { LobbyConnector } from '@services'

function getRefreshedTourneyList(this: LobbyConnector, data) {

  const result = []
  const source = data.roomRefreshList

  for (const value of Object.values(source)) {
    for (const tourneyId of Object.values(value)) {
      result.push({
        playerCount: this.parseInt(tourneyId.tournamentPlayerCount),
        winAmount: this.parseFloat(tourneyId.tournamentWinAmount),
        status: this.parseInt(tourneyId.tournamentStatus),
        type: this.parseInt(tourneyId.subTabDetails),
        tournamentId: this.parseInt(tourneyId.id),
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
