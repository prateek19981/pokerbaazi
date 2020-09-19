const cancelReservedSeat = () => {
  return {
    isReserved: null,
    reserveSeatActionMessage: null,
  }
}

function getPlayerState(data) {
  return { seatId: Number(data.tableIndex), status: 0 }
}

export default {
  triggerAction: 'UserSeatActionResponse:reservedcancelaction',
  responseHandlers: [
    {
      processMethod: cancelReservedSeat,
      mobxEventName: 'cancelReservedSeat',
    },
    {
      processMethod: getPlayerState,
      mobxEventName: 'playerStateChange',
    },
  ],
}
