import { TableConnector } from '../../connector'

const getTableJoinInfo = response => {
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
  res.isSeated = true
  res.ritCheckBox = response.ritCheckBox
  return res
}

const getSeatInfo = response => {
  if (response) {
    return {
      seatId: response.tableIndex,
      caption: '',
      userChips: response.balance,
      betAmount: response.tempBetBalance,
      userName: response.userName,
      avatarId: response.avatarNumber,
      playerId: response.userId,
      level: response.tierLevelName,
      cards: null,
    }
  }
  return {}
}

async function joinGame(this: TableConnector, roomId, seatId, buyInAmount, autoBuyIn, gameType) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const request = {
    type: 'JoinTableRequest',
    classObj: {
      tempBalance: buyInAmount,
      tableIndex: seatId,
      autoBuyin: autoBuyIn,
      roomId: roomId,
      sessionId: session.SESSION_ID,
      gameType: gameType,
    },
  }

  try {
    const response = await this._socket.emitAsync('request', request)
    this.emit('userJoinGame', getSeatInfo(response.classObj))
    // this.emit('joinedTableInfo', getTableJoinInfo(response.classObj))
  } catch (err) {
    console.error('Error at joinGame: ', err)
    return err
  }
}

function userJoinActionResponseHandler(data) {
  if (!data) {
    return {
      seatId: -1,
      betAmount: -1,
      userChips: -1,
      caption: 'BB',
      userName: '',
      playerId: 0,
    }
  }

  const res: any = {}
  try {
    res.seatId = data.tableIndex
    res.caption = 'BB'
    res.userChips = null
    res.betAmount = data.tempBetBalance
    res.userName = data.userName
    res.playerId = data.userId
    res.avatarId = data.avatarNumber
    res.cards = ['CB']
  } catch (err) {
    console.error('Error at userJoinActionResponseHandler: ', err)
    return err
  }

  return res
}

export default {
  requestMethod: joinGame,
  triggerAction: 'UserJoinActionResponse',
  responseHandlers: [
    {
      processMethod: userJoinActionResponseHandler,
      mobxEventName: 'userJoinGame',
    },
  ],
}
