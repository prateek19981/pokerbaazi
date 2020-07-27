function startGameResponseHandler(response) {
  if (!response.details) {
    return {
      dealerSeatId: -1,
      smallBlindSeatId: -1,
      bigBlindSeatId: -1,
      straddleSeatId: -1,
    }
  }

  const res = {}
  // In case no bet straddle then setting it to -1. Need to confirm with Team
  res.straddleSeatId = -1

  try {
    for (const entries in Object.keys(response.details)) {
      // dealerSeatId
      if (response.details[entries].d === true) {
        res.dealerSeatId = response.details[entries].tableIndex
      }
      // smallBlindSeatId
      if (response.details[entries].sb === true) {
        res.smallBlindSeatId = response.details[entries].tableIndex
      }
      // bigBlindSeatId
      if (response.details[entries].bb === true) {
        res.bigBlindSeatId = response.details[entries].tableIndex
      }
      // straddleSeatId
      if (response.details[entries].straddle === true) {
        res.straddleSeatId = response.details[entries].tableIndex
      }
    }
  } catch (e) {
    console.error('Error at startGameResponseHandler', e)
  }
  return res
}

export default {
  triggerAction: 'StartGameResponse',
  responseHandlers: [
    {
      processMethod: startGameResponseHandler,
      mobxEventName: 'gameReady',
    },
  ],
}
