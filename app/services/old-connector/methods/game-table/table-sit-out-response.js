function tableSitOutResponseHandler(data) {
  return { seatId: data.seatId }
}

export default {
  triggerAction: 'sitaction',
  responseHandlers: [
    {
      processMethod: tableSitOutResponseHandler,
      mobxEventName: 'sitOut',
    },
  ],
}
