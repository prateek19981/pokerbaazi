const tournamentStakeResponseHandler = response => {
  const data = response.tournamentStakeLevel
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
