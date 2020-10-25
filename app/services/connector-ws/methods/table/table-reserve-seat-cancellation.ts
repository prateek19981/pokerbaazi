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
  responseHandlers: [{
    triggerAction: 'UserSeatActionResponse:reservedcancelaction',
    mobxEventName: 'cancelReservedSeat',
    processMethod: cancelReservedSeat,
  }, {
    triggerAction: 'UserSeatActionResponse:reservedcancelaction',
    mobxEventName: 'playerStateChange',
    processMethod: getPlayerState,
  }],
}
