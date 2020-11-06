import { TableConnector } from '../../connector'

const getTableJoinInfo = (response) => {
  if (!response) return {}
  return {
    userSeatId: response.tableIndex,
    isSeated: true,
    ritCheckBox: response.ritCheckBox,
  }
}

function getUserJoinData(data) {
  if (!data) return {}

  return {
    userSeatId: data.tableIndex,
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
    userSeatId: data.tableIndex,
    status: 0,
  }
}

const getPostBlindStatus = (response) => {
  if (!response) return null
  return {
    userSeatId: response.tableIndex,
    postBlindStatus: 1,
  }
}

function processUserJoinGame(this: TableConnector, response) {
  this.emit('userJoinGame', getUserJoinData(response))
  this.emit('joinedTableInfo', getTableJoinInfo(response))
  this.emit('playerStateChange', stateChangeHandler(response))
  this.emit('postBlindStatus', getPostBlindStatus(response))
}

async function joinGame(this: TableConnector, roomId, seatId, buyInAmount, autoBuyIn, gameType) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const response: any = await this.emitAsync(
    'JoinTableRequest', {
      tempBalance: buyInAmount,
      tableIndex: seatId,
      autoBuyin: autoBuyIn,
      roomId: roomId,
      sessionId: session.SESSION_ID,
      gameType: gameType,
    },
  )

  processUserJoinGame.call(this, response)
}

export default {
  requestMethod: joinGame,
  responseHandlers: [{
    triggerAction: 'UserJoinActionResponse',
    processMethod: processUserJoinGame,
  }]
}
