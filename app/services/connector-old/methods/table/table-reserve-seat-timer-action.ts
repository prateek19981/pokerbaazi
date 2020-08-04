export default {
  triggerAction: 'UserSeatActionResponse:reservedtimeraction',
  responseHandlers: [
    {
      processMethod: null,
      mobxEventName: 'reservedTimerAction',
    },
  ],
}
