function getSitOutDetails(data) {
  return { seatId: data.tableIndex, status: 3 }
}

export default {
  triggerAction: 'sitaction',
  responseHandlers: [
    {
      processMethod: getSitOutDetails,
      mobxEventName: 'playerStateChange',
    },
  ],
}
