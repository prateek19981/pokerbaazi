import { TourneyConnector } from '@services'

function processTourneyStakeDetails(this: TourneyConnector, response) {
  const data: any = { timestamp: 0 }

  if (response) {
    const data: any = {
      rebuyInCount: this.parseInt(response.rebuyCount),
      rebuyEndLevel: this.parseInt(response.rebuyEndLevel),
      addonAvailable: !!response.addonAvailable,
      lateRegAvailable: !!response.lateRegAvailabl,
      paidPlayers: this.parseInt(response.playersPerTable),
    }

    response.tournamentStakeLevel && (data.stakeDetails = Object.values(response.tournamentStakeLevel))
    data.timestamp = this.parseInt(response.timestamp)
  }

  this.emit('tournamentStakeDetails', data)
}

export default {
  responseHandlers: [{
    triggerAction: 'TournamentInfoResponse',
    processMethod: processTourneyStakeDetails
  }]
}
