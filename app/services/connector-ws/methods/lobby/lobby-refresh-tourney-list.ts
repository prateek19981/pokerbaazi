import { LobbyConnector } from '@services'

function processRefreshedTourneyList(this: LobbyConnector, response) {
  const data = []

  if (response && response.roomRefreshList) {
    const source = response.roomRefreshList

    for (const value of Object.values(source)) {
      for (const tourney of Object.values(value)) {
        data.push({
          tournamentId: this.parseInt(tourney.id),
          playerCount: this.parseInt(tourney.tournamentPlayerCount),
          status: this.parseInt(tourney.tournamentStatus),
          type: this.parseInt(tourney.subTabDetails),
          winAmount: this.parseFloat(tourney.tournamentWinAmount)
        })
      }
    }
  }

  this.emit('auto-refresh-tourney-list', data)
}

export default {
  responseHandlers: [{
    triggerAction: 'TournamentRoomRefreshResponse',
    processMethod: processRefreshedTourneyList
  }]
}
