export default {
  triggerAction: 'UserSeatActionResponse:reservedcancelaction',
  responseHandlers: [
    {
      processMethod: null,
      mobxEventName: 'reserveSeatCancellation',
    },
  ],
}
