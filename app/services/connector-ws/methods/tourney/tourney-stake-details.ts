const tournamentStakeResponseHandler = response => {
  const data = response.tournamentStakeLevel

  const res: any = {}
  data && (res.stakeDetails = Object.values(data))
  res.rebuyInCount = response.rebuyCount
  res.rebuyEndLevel = response.rebuyEndLevel
  res.addonAvailable = !!response.addonAvailable
  res.lateRegAvailable = !!response.lateRegAvailable
  res.paidPlayers = response.playersPerTable
  return res
}

export default {
  triggerAction: 'TournamentInfoResponse',
  responseHandlers: [
    {
      processMethod: tournamentStakeResponseHandler,
      mobxEventName: 'tournamentStakeDetails',
    },
  ],
}
