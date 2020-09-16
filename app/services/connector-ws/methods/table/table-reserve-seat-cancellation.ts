const cancelReservedSeat = () => {
  return {
    newUserReserveSeatId: -1,
    isReserved: null,
    reserveSeatActionMessage: null,
  }
}

export default {
  triggerAction: 'UserSeatActionResponse:reservedcancelaction',
  responseHandlers: [
    {
      processMethod: cancelReservedSeat,
      mobxEventName: 'cancelReservedSeat',
    },
  ],
}
