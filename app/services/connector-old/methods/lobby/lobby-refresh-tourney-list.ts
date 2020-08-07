function refreshTourneyListHandler(data) {
  return data
}

export default {
  triggerAction: 'TournamentRoomRefreshResponse',
  responseHandlers: [
    {
      processMethod: refreshTourneyListHandler,
      mobxEventName: 'refreshTourneyList',
    },
  ],
}
