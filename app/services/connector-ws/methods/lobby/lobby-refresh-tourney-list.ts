import { LobbyConnector } from '@services'

function processRefreshedTourneyList(this: LobbyConnector, response) {
  const data = []

  if (response && response.roomRefreshList) {
    const source = response.roomRefreshList

    for (const value of Object.values(source)) {
      for (const tourneyId of Object.values(value)) {
        data.push({
          playerCount: this.parseInt(tourneyId.tournamentPlayerCount),
          winAmount: this.parseFloat(tourneyId.tournamentWinAmount),
          status: this.parseInt(tourneyId.tournamentStatus),
          type: [this.parseInt(tourneyId.subTabDetails)],
          tournamentId: this.parseInt(tourneyId.id),
        })
      }
    }
  }

  this.emit('refreshTourneyList', data)
}

export default {
  responseHandlers: [{
    triggerAction: 'TournamentRoomRefreshResponse',
    processMethod: processRefreshedTourneyList,
  }]
}
