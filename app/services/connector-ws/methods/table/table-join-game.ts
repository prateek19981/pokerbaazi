import { TableConnector } from '../../connector'

const getTableJoinInfo = response => {
  if (!response) return {}

  return {
    seatId: response.tableIndex,
    isSeated: true,
    ritCheckBox: response.ritCheckBox,
    postBlindStatus: !!response.autoPostBB,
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

const getPostBlindStatus = response => {
  if (!response) return null
  return {
    seatId: response.tableIndex,
    postBlindStatus: 1,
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
  this.emit('postBlindStatus', getPostBlindStatus(response.classObj))
}

export default {
  requestMethod: joinGame,
  responseHandlers: [{
    triggerAction: 'UserJoinActionResponse',
    mobxEventName: 'userJoinGame',
    processMethod: getUserJoinData,
  }, {
    triggerAction: 'UserJoinActionResponse',
    mobxEventName: 'playerStateChange',
    processMethod: stateChangeHandler,
  }],
}
