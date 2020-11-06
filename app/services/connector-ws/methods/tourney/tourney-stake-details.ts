import { TourneyConnector } from '@services'

function getTourneyStakeDetails(this: TourneyConnector, response) {
  const data = response.tournamentStakeLevel

  const res: any = {
    rebuyInCount: response.rebuyCount,
    rebuyEndLevel: response.rebuyEndLevel,
    addonAvailable: !!response.addonAvailable,
    lateRegAvailable: !!response.lateRegAvailabl,
    paidPlayers: response.playersPerTable,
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
