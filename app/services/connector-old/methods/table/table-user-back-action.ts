function tableSitOutResponseHandler(data) {
  return { seatId: data.seatId }
}

export default {
  triggerAction: 'backaction',
  responseHandlers: [
    {
      processMethod: tableSitOutResponseHandler,
      mobxEventName: 'backAction',
    },
  ],
}
