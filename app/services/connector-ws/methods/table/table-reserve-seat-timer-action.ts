let totalTimerCount = -1

const getReservedTimerDetails = response => {
  if (!response || !response.calledFromWaitList || totalTimerCount > response.reservedTimer) {
    return null
  }

  totalTimerCount = response.reservedTimer

  return {
    reserveTimer: response.reservedTimer,
  }
}

export default {
  triggerAction: 'UserSeatActionResponse:reservedtimeraction',
  responseHandlers: [
    {
      processMethod: getReservedTimerDetails,
      mobxEventName: 'reservedTimerAction',
    },
  ],
}
