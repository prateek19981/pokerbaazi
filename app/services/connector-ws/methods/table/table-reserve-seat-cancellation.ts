const cancelReservedSeat = () => {
  return { isReserved: null, reserveSeatActionMessage: null }
}

const getPlayerState = (data) => {
  return { userSeatId: Number(data.tableIndex), status: 0 }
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
  }]
}
