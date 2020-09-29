const userTourneyTableListHandler = response => {
  if (!response) return null
  return response.tableDetails
}

export default {
  triggerAction: 'TournamentGamePlayedTablesResponse',
  responseHandlers: [
    {
      processMethod: userTourneyTableListHandler,
      mobxEventName: 'userTourneyTableList',
    },
  ],
}
