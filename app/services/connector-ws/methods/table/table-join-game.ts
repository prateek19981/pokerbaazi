import { TableConnector } from '../../connector'

const getTableJoinInfo = response => {
  if (!response) return {}

  return {
    seatId: response.tableIndex,
    buyInAmount: response.tempBetBalance,
    isSeated: true,
    ritCheckBox: response.ritCheckBox,
  }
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
    this.emit('joinedTableInfo', getTableJoinInfo(response.classObj))
  } catch (err) {
    console.error('Error at joinGame: ', err)
    return err
  }
}

function userJoinActionResponseHandler(data) {
  if (!data) return {}

  return {
    seatId: data.tableIndex,
    caption: 'BB', // TODO: Fix caption here
    userChips: null,
    betAmount: data.tempBetBalance,
    userName: data.userName,
    playerId: data.userId,
    avatarId: data.avatarNumber,
    cards: ['CB'],
  }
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
