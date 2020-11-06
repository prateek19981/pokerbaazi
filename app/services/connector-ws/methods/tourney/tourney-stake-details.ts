import { TourneyConnector } from '@services'

function getTourneyStakeDetails(this: TourneyConnector, response) {
  const data = response.tournamentStakeLevel

  const res: any = {
    rebuyInCount: this.parseInt(response.rebuyCount),
    rebuyEndLevel: this.parseInt(response.rebuyEndLevel),
    addonAvailable: !!response.addonAvailable,
    lateRegAvailable: !!response.lateRegAvailabl,
    paidPlayers: this.parseInt(response.playersPerTable),
  }

  data && (res.stakeDetails = Object.values(data))
  return res
}

export default {
  responseHandlers: [{
    triggerAction: 'TournamentInfoResponse',
    mobxEventName: 'tournamentStakeDetails',
    processMethod: getTourneyStakeDetails,
  }]
}
