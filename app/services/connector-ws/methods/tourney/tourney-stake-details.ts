import { TourneyConnector } from '@services'

function processTourneyStakeDetails(this: TourneyConnector, response) {
  const data = null
  if (response) {
    const data: any = {
      rebuyInCount: response.rebuyCount,
      rebuyEndLevel: response.rebuyEndLevel,
      addonAvailable: !!response.addonAvailable,
      lateRegAvailable: !!response.lateRegAvailabl,
      paidPlayers: response.playersPerTable,
    }

    response.tournamentStakeLevel && (data.stakeDetails = Object.values(response.tournamentStakeLevel))
  }
  this.emit('tournamentStakeDetails', data)
}

export default {
  responseHandlers: [{
    triggerAction: 'TournamentInfoResponse',
    processMethod: processTourneyStakeDetails,
  }]
}
