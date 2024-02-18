import cloneDeep from 'lodash/cloneDeep'

import { Logger } from '../../../../utils'
import { Connector } from '../../connector'
import { GAME_START_REQUEST } from '../connector-methods'
import { FLOP_STATE } from '@constants'

function getUserStateInfo(this: Connector, params: any) {
  const result = { isFolded: false }

  if (params.seatInfoRsponseData) {
    const userList = this.userList
    const user = userList.find((_user) => _user.username === this.currentUser)

    if (user) {
      if (user.state === 'Fold') {
        result.isFolded = true
      }
    }
  }

  return result
}
function getGameStateInfo(this: Connector) {
  const gameId = this.parseInt(this.roomProperties.gameId)

  const currentUser = this.userList.filter((user) => user.username === this.currentUser)
  const userSeatId = currentUser[0] ? currentUser[0].seatId : -1
  const userSeated = !!currentUser[0] && !(currentUser[0]?.state === 'Reserved')
  const userInGame = !!currentUser[0] && !(currentUser[0]?.state === 'Reserved' || currentUser[0]?.state === 'Sitout')

  return {
    flopState: FLOP_STATE.PRE_FLOP,
    userSeated: this.parseBool(userSeated),
    userInGame: this.parseBool(userInGame),
    userSeatId: this.parseInt(userSeatId),
    gameBigBlind: this.parseInt(this.roomProperties.bigBlind),
    gameSmallBlind: this.parseInt(this.roomProperties.smallBlind),
    // In case of zoom
    gameHandId: this.parseInt(this.gameHandId),
    gameId,
  }
}

async function processGameStartDetails(this: Connector, params: any, animate: boolean) {
  try {
    const gameState: any = {}
    const dealerState: any = {}

    const { userSeated, userInGame, userSeatId, flopState } = getGameStateInfo.call(this)
    const { isFolded } = getUserStateInfo.call(this, params)

    gameState.userSeatId = userSeatId
    gameState.userSeated = userSeated
    gameState.userInGame = userInGame
    gameState.isFolded = isFolded
    gameState.flopState = flopState
    gameState.userSeats = cloneDeep(this.userList)
    gameState.timestamp = null

    dealerState.dealSeatId = params.dealerSeatId
    dealerState.timestamp = params.timestamp

    this.gameState.setState(gameState)

    if(params.splashDetails && params.splashDetails.isSplashDrop) {
      this.fireAnimationEvent('table-splash-the-pot-show', params.splashDetails, false)  
    }
    
    this.fireAnimationEvent('table-dealer-show', dealerState, animate)
  } catch (err) {
    Logger.error('Error in start details', err)
  }
}

const gameStart = {
  responseHandlers: [
    {
      triggerAction: GAME_START_REQUEST,
      processMethod: processGameStartDetails,
    },
  ],
}

export default gameStart
