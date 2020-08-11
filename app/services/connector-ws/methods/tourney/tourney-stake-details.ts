const tournamentStakeResponseHandler = response => {
  const data = response.tournamentStakeLevel
  const res: any = {}
  data && (res.stakeDetails = Object.values(data))
  res.rebuyInCount = data.rebuyCount
  res.rebuyEndLevel = data.rebuyEndLevel
  res.addonAvailable = !!data.addonAvailable
  res.lateRegAvailable = !!data.lateRegAvailable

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
