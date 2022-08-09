import cloneDeep from 'lodash/cloneDeep'

import { RoomHandler } from '../../connector'
import { GAME_START_REQUEST } from '../sfs-connector-methods'
import { Logger } from '@baazi-games/rn-services-logger'
import { sfsLoginDetails } from '../../sfs-login-details'

function getUserStateInfo(this: RoomHandler, params: any) {
  const result = { isFolded: false, isSitOut: false }

  if (params.seatInfoRsponseData) {
    const userList = this.userList
    const user = userList.find((_user) => _user.username === sfsLoginDetails.username)

    if (user) {
      if (user.state === 'Sitout') {
        result.isSitOut = true
      }
      if (user.state === 'Fold') {
        result.isFolded = true
      }
    }
  }

  return result
}
function getGameStateInfo(this: RoomHandler) {
  const gameId = this.parseInt(this.roomProperties.gameId)

  const currentUser = this.userList.filter((user) => user.username === sfsLoginDetails.username)
  const userSeatId = currentUser[0] ? currentUser[0].seatId : -1
  const userSeated = !!currentUser[0] && !(currentUser[0]?.state === 'Reserved')
  const userInGame =
    !!currentUser[0] && !(currentUser[0]?.state === 'Reserved' || currentUser[0]?.state === 'Sitout')

  return {
    handStrength: null,
    flopState: 'preFlop',
    availableExtraTime: this.parseInt(this.roomProperties.extraTime),
    userSeated: this.parseBool(userSeated),
    userInGame: this.parseBool(userInGame),
    userSeatId: this.parseInt(userSeatId),
    gameBigBlind: this.parseInt(this.roomProperties.bigBlind),
    gameSmallBlind: this.parseInt(this.roomProperties.smallBlind),
    anteAmount: this.parseInt(this.roomProperties.ante),
    // In case of zoom
    isAutoSitout: false,
    // gameName: this.parseString(source.tournamentName),
    gameHandId: this.parseInt(this.gameHandId),
    isExtraTimeEnabled: this.parseBool(this.roomProperties.isExtraTimeEnabled),
    // isProgressiveBounty,
    gameId,
  }
}

function getDealerSeatIdInfo(this: RoomHandler, params: any) {
  return params.dealerSeatId - 1
}

async function processGameStartDetails(this: RoomHandler, params) {
  try {
    const gameState: any = {}
    const dealerState: any = {}
    const userSeatedState: any = {}
    const extraTime: any = {}
    const hideState: any = { }

    const {
      userSeated,
      userInGame,
      userSeatId,
      flopState,
      gameLevel,
      handStrength,
      sitOutNextHand,
      isAutoSitout,
      availableExtraTime,
      isExtraTimeEnabled
    } = getGameStateInfo.call(this, params)
    const { isFolded, isSitOut } = getUserStateInfo.call(this, params)

    const dealSeatId = getDealerSeatIdInfo.call(this, params)

    const reJoinState = {
      isAutoSitout,
      timestamp: null
    }

    gameState.userSeatId = userSeatId
    gameState.userSeated = userSeated
    gameState.userInGame = userInGame
    gameState.isFolded = isFolded
    gameState.isSitOut = isSitOut
    gameState.flopState = flopState
    // gameState.gameTotalPotAmount = gameTotalPotAmount
    gameState.userSeats = cloneDeep(this.userList)
    gameState.sitOutNextHand = sitOutNextHand
    gameState.gameLevel = gameLevel
    gameState.handStrength = handStrength
    gameState.timestamp = null
    gameState.isChatBlocked = false
    gameState.isAutoSitout = isAutoSitout

    dealerState.dealSeatId = dealSeatId
    dealerState.timestamp = params.timestamp

    userSeatedState.userSeated = userSeated

    extraTime.availableExtraTime = availableExtraTime
    extraTime.timestamp = params.timestamp

    this.fireDataEvent('table-start-game', gameState)
    this.fireAnimationEvent('table-details-show-leaderboard-data', { fetchLeaderboard: true })
    this.fireAnimationEvent('table-dealer-show', dealerState)
    if (userInGame && isExtraTimeEnabled) {
      this.fireAnimationEvent('table-player-extra-timer-show', extraTime)
    }

    if (isSitOut) {
      this.fireAnimationEvent('table-player-extra-timer-hide', hideState)
      this.fireAnimationEvent('table-rejoin-show', reJoinState)
    } else {
      this.fireAnimationEvent('table-rejoin-hide', hideState)
    }
  } catch (err) {
    Logger.error('Error in start details', err)
  }
}

export default {
  responseHandlers: [
    {
      triggerAction: GAME_START_REQUEST,
      processMethod: processGameStartDetails,
    },
  ],
}
