const extractInfo = response => {
  if (!response) {
    return [
      {
        seatId: -1,
        buyinAmount: -1,
        isSeated: null,
        ritCheckBox: null,
      },
    ]
  }

  const res = {}
  res.seatId = response.tableIndex
  res.buyinAmount = response.tempBetBalance
  res.isSeated = false
  res.ritCheckBox = response.ritCheckBox
  return [{ ...res }]
}

const getSeatInfo = response => {
  const res = {}
  res.seatId = response.tableIndex
  res.caption = 'BB'
  res.userChips = response.balance
  res.betAmount = response.tempBetBalance
  res.userName = response.userName
  return res
}

async function tableJoinGameRequest(session, roomId, seatId, buyInAmount, autoBuyIn) {
  const request = {
    type: 'JoinTableRequest',
    classObj: {
      tempBalance: buyInAmount,
      tableIndex: seatId,
      autoBuyIn: autoBuyIn,
      roomId: roomId,
      sessionId: session.sessionId,
      gameType: 1,
    },
  }

  await this.socket.emitAsync('request', request, (err, data) => {
    if (err) {
      console.error('Error from method', err)
      return err
    }

    try {
      if (data) {
        data = JSON.parse(data)
        this.emit('takeSeat', extractInfo(data.classObj))
        this.emit('UserJoinActionResponse', getSeatInfo(data.classObj))
      }
    } catch (err) {
      console.error('Error: ', err)
    }
  })
}

function tableUserJoinActionResponseHandler(data) {
  if (!data) {
    return [
      {
        seatId: -1,
        betAmount: -1,
        userChips: -1,
        caption: 'BB',
        userName: '',
        playerId: 0,
      },
    ]
  }

  const res = {}
  try {
    res.seatId = data.tableIndex
    res.caption = 'BB'
    res.userChips = null
    res.betAmount = data.tempBetBalance
    res.userName = data.userName
    res.playerId = data.userId
  } catch (e) {
    console.error('Error at userJoinActionResponseHandler', e)
  }

  return res
}

export default {
  requestMethod: tableJoinGameRequest,
  triggerAction: 'UserJoinActionResponse',
  responseHandlers: [
    {
      processMethod: tableUserJoinActionResponseHandler,
      mobxEventName: 'UserJoinActionResponse',
    },
  ],
}
