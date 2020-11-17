import { TableConnector } from '../../connector'

function getTableJoinInfo(this: TableConnector, response: any) {
  const source = response.classObj
  const result: any = { }

  result.seatId = this.parseInt(source.tableIndex)
  result.isSeated = true
  result.ritCheckBox = this.parseBool(source.ritCheckBox)

  return result
}

function getUserJoinData(this: TableConnector, response: any) {
  const source = response.classObj
  const result: any = { }

  result.seatId = this.parseInt(source.tableIndex)
  result.state = 'WaitForBB' // FIXME: 'WaitForBB' caption only for cash games not for tournaments.
  result.stake = this.parseInt(source.tempBetBalance)
  result.username = this.parseString(source.userName)
  result.userId = this.parseInt(source.userId)
  result.avatarId = this.parseInt(source.avatarNumber)
  result.level = this.parseString(source.tierLevelName)
  result.cards = []

  return result
}

function stateChangeHandler(this: TableConnector, response: any) {
  const source = response.classObj
  const result: any = { }

  result.seatId = this.parseInt(source.tableIndex)
  result.status = 'none'

  return result
}

function getPostBlindStatus(this: TableConnector, response: any) {
  const source = response.classObj
  const result: any = { }

  result.seatId = this.parseInt(source.tableIndex)
  result.postBlindStatus = 1

  return result
}

function processUserJoinGame(this: TableConnector, response: any) {
  const result: any = { }

  result.userJoindetails = getUserJoinData.call(this, response)
  result.userState = stateChangeHandler.call(this, response)

  result.joinedTableDetails = getTableJoinInfo.call(this, response)
  result.postBlindStatus = getPostBlindStatus.call(this, response)
  result.timestamp = this.parseInt(response.classObj.timestamp)

  return result

  // this.fireEvent('table-user-join-game', result)

  // this.fireEvent(`${eventType}-user-join-game`, getUserJoinData.call(this, response))
  // this.fireEvent(`${eventType}-player-state-change`, stateChangeHandler.call(this, response))
  //
  // if (!isAutoResponse) {
  //   this.fireEvent(`${eventType}-joined-table-info`, getTableJoinInfo.call(this, response))
  //   this.fireEvent(`${eventType}-post-blind-status`, getPostBlindStatus.call(this, response))
  // }
}

function processAutoUserJoinGame(this: TableConnector, response: any) {
  const result: any = { }

  result.userJoindetails = getUserJoinData.call(this, response)
  result.userState = stateChangeHandler.call(this, response)
  result.timestamp = this.parseInt(response.classObj.timestamp)

  // this.fireEvent('table-user-join-game', result)

  // this.fireEvent(`${eventType}-user-join-game`, getUserJoinData.call(this, response))
  // this.fireEvent(`${eventType}-player-state-change`, stateChangeHandler.call(this, response))
  //
}

async function joinGame(this: TableConnector, seatId, buyInAmount, autoBuyIn) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const response: any = await this.emitAsync(
    'JoinTableRequest', {
      roomId: this.roomId,
      gameType: this.gameType,
      tempBalance: buyInAmount,
      tableIndex: seatId,
      autoBuyin: autoBuyIn,
      sessionId: session.SESSION_ID,
    }
  )

  return processUserJoinGame.call(this, response)
}

export default {
  requestMethod: joinGame,
  responseHandlers: [{
    triggerAction: 'UserJoinActionResponse',
    processMethod: processAutoUserJoinGame
  }]
}
