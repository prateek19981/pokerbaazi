import { RegularTableConnector } from '../../connector'

const getTableJoinInfo = response => {
  if (!response) return {}

  return {
    seatId: response.tableIndex,
    isSeated: true,
    ritCheckBox: response.ritCheckBox,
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
  if (!data) return {}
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

async function joinGame(this: RegularTableConnector, roomId, seatId, buyInAmount, autoBuyIn, gameType) {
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

  const userJoinGame = getUserJoinData(response.classObj)
  const joinedTableInfo = getTableJoinInfo(response.classObj)
  const playerStateChange = stateChangeHandler(response.classObj)
  const postBlindStatus = getPostBlindStatus(response.classObj)

  // TODO: Remove below events once integrated with poker-table-view model

  this.emit('userJoinGame', userJoinGame)
  this.emit('joinedTableInfo', joinedTableInfo)
  this.emit('playerStateChange', playerStateChange)
  this.emit('postBlindStatus', postBlindStatus)

  return {
    userJoinGame,
    joinedTableInfo,
    playerStateChange,
    postBlindStatus
  }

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
  }]
}
