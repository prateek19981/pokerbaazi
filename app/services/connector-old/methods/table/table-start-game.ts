function tableStartGameResponseHandler(response) {
  if (!response.details) {
    return {
      dealerSeatId: -1,
      smallBlindSeatId: -1,
      bigBlindSeatId: -1,
      straddleSeatId: -1,
    }
  }

  const res: any = {}
  res.straddleSeatId = -1

  try {
    for (const entries in Object.keys(response.details)) {
      if (response.details[entries].d === true) {
        res.dealerSeatId = response.details[entries].tableIndex
      }
      if (response.details[entries].sb === true) {
        res.smallBlindSeatId = response.details[entries].tableIndex
      }
      if (response.details[entries].bb === true) {
        res.bigBlindSeatId = response.details[entries].tableIndex
      }
      if (response.details[entries].straddle === true) {
        res.straddleSeatId = response.details[entries].tableIndex
      }
    }
  } catch (err) {
    console.error('Error at tableStartGameResponseHandler', err)
    return err
  }
  return res
}

const tableGetSeatIndices = res => {
  const indices = []
  for (const values in Object.values(res.details)) {
    if (res.details[values].status === 0) {
      indices.push(Number(res.details[values].tableIndex))
    }
  }
  return indices
}

export default {
  triggerAction: 'StartGameResponse',
  responseHandlers: [
    {
      processMethod: tableStartGameResponseHandler,
      mobxEventName: 'gameInit',
    },
    {
      processMethod: tableGetSeatIndices,
      mobxEventName: 'gameReady',
    },
  ],
}
