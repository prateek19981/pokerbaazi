export default {
  triggerAction: 'UserTournamentStatusResponse',
  responseHandlers: [
    {
      processMethod: null,
      mobxEventName: 'tourneyUserStatus',
    },
  ],
}
