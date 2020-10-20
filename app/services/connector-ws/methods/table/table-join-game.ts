import { TableConnector } from '../../connector'

const getTableJoinInfo = response => {
  if (!response) return {}

  return {
    seatId: response.tableIndex,
    isSeated: true,
    ritCheckBox: response.ritCheckBox,
    // postBlindStatus: response.playAllowed ? 1 : 0
    postBlindStatus: 1
  }
}

function getUserJoinData(data) {
  if (!data) return {}

  return {
    seatId: data.tableIndex,
    caption: 'WaitForBB',
    balance: data.tempBetBalance,
    userName: data.userName,
    playerId: data.userId,
    avatarId: data.avatarNumber,
    level: data.tierLevelName,
    cards: null,
  }
}

function stateChangeHandler(data) {
  return {
    seatId: data.tableIndex,
    status: 0,
  }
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

  const response = await this._socket.emitAsync('request', request)

  this.emit('userJoinGame', getUserJoinData(response.classObj))
  this.emit('joinedTableInfo', getTableJoinInfo(response.classObj))
  this.emit('playerStateChange', stateChangeHandler(response.classObj))
}

export default {
  requestMethod: joinGame,
  triggerAction: 'UserJoinActionResponse',
  responseHandlers: [
    {
      processMethod: getUserJoinData,
      mobxEventName: 'userJoinGame',
    },
    {
      processMethod: stateChangeHandler,
      mobxEventName: 'playerStateChange',
    },
  ],
}
