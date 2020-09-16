const getTourneyStakeDetails = response => {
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
  triggerAction: 'TournamentInfoResponse',
  responseHandlers: [
    {
      processMethod: getTourneyStakeDetails,
      mobxEventName: 'tournamentStakeDetails',
    },
  ],
}
