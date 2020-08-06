const tournamentStakeResponseHandler = response => {
  const data = response.classObj.tournamentStakeLevel
  return data && Object.values(data)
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
