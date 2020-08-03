import { TableConnector } from '../../connector'

const extractInfo = response => {
  if (!response) {
    return {
      seatId: -1,
      buyInAmount: -1,
      isSeated: null,
      ritCheckBox: null,
    }
  }

  const res: any = {}
  res.seatId = response.tableIndex
  res.buyInAmount = response.tempBetBalance
  res.isSeated = false
  res.ritCheckBox = response.ritCheckBox
  return res
}

const getSeatInfo = response => {
  const res: any = {}
  res.seatId = response.tableIndex
  res.caption = 'BB'
  res.userChips = response.balance
  res.betAmount = response.tempBetBalance
  res.userName = response.userName
  return res
}

async function tableJoinGame(
  this: TableConnector,
  roomId,
  seatId,
  buyInAmount,
  autoBuyIn,
  gameType,
) {
  const request = {
    type: 'JoinTableRequest',
    classObj: {
      tempBalance: buyInAmount,
      tableIndex: seatId,
      autoBuyin: autoBuyIn,
      roomId: roomId,
      sessionId: this._session.SESSION_ID,
      gameType: gameType,
    },
  }

  try {
    const response = await this._socket.emitAsync('request', request)
    this.emit('takeSeat', extractInfo(response.classObj))
    this.emit('UserJoinActionResponse', getSeatInfo(response.classObj))
  } catch (err) {
    console.error('Error at tableJoinGame: ', err)
    return err
  }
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

  const res: any = {}
  try {
    res.seatId = data.tableIndex
    res.caption = 'BB'
    res.userChips = null
    res.betAmount = data.tempBetBalance
    res.userName = data.userName
    res.playerId = data.userId
  } catch (err) {
    console.error('Error at userJoinActionResponseHandler', err)
    return err
  }

  return res
}

export default {
  requestMethod: tableJoinGame,
  triggerAction: 'UserJoinActionResponse',
  responseHandlers: [
    {
      processMethod: tableUserJoinActionResponseHandler,
      mobxEventName: 'userJoinActionResponse',
    },
  ],
}
