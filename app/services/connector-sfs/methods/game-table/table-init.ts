import { TABLE_INIT_REQUEST } from '../sfs-connector-methods'
import { Sentry } from '../../../sentry'
import { RoomHandler, joinedZoomLobby, SfsConnector } from '../../connector'
import { COIN_TYPE, GAME_ID, GAME_TYPE, NUMBER_OF_CARDS } from '@constants'
import { ACTION_ID } from '../../constants'
import { Logger } from '../../../logger'
import * as SFS2X from 'sfs2x-api'

async function tableInitRequest(this:RoomHandler) {
  try {
    this.sfs.send(new SFS2X.ExtensionRequest(TABLE_INIT_REQUEST, null, this.room))
  } catch (err) {
    console.error(err)
  }
}

function getCardRank(rank: string) {
  if (rank === 'one') return '1'
  else if (rank === 'two') return '2'
  else if (rank === 'three') return '3'
  else if (rank === 'four') return '4'
  else if (rank === 'five') return '5'
  else if (rank === 'six') return '6'
  else if (rank === 'seven') return '7'
  else if (rank === 'eight') return '8'
  else if (rank === 'nine') return '9'
  else if (rank === 'ten') return '10'
  else if (rank === 'jack') return 'J'
  else if (rank === 'queen') return 'Q'
  else if (rank === 'king') return 'K'
  else if (rank === 'ace') return 'A'
  else {
    Sentry.log(`Not found rank in TableInitNewEnigne: ${JSON.stringify({ rank })}`)
    return null
  }
}

function getCardSuit(this: RoomHandler, suit: string) {
  if (suit === 'hearts') return 'H'
  else if (suit === 'spades') return 'S'
  else if (suit === 'clubs') return 'C'
  else if (suit === 'diamonds') return 'D'
  else {
    Sentry.log(`Not found suit in init: ${JSON.stringify({ suit })}`)
    return null
  }
}

function getUserCaption(this: RoomHandler, user: any, flopState: 'preFlop' | 'postFlop') {
  if ((this.parseInt(user.status) === 1 || this.parseInt(user.status) === -1)) {
    return 'waitingForBlinds'
  } else if (this.parseBool(user.userFold)) {
    return 'fold'
  } else if (this.parseBool(user.userAction)) {
    return this.parseString(user.userAction).toLowerCase()
  } else if (this.parseBool(user.sb) && flopState === 'preFlop') {
    return 'sb'
  } else if (this.parseBool(user.bb) && flopState === 'preFlop') {
    return 'bb'
  } else if (this.parseBool(user.straddle)) {
    return 'straddle'
  } else if (this.parseBool(user.isSitOut)) {
    return 'sitOut'
  } else {
    return 'none'
  }
}

function getFormattedCards(this: RoomHandler, cards: any) {
  const result = []

  cards.forEach((item) => {
    const suit = item.suit.toLowerCase()
    const rank = item.value.toLowerCase()
    const cardSuit = getCardSuit.call(this, suit)
    const cardRank = getCardRank.call(this, rank)
    result.push(cardRank + cardSuit)
  })

  return result
}

function getRitCards(this:RoomHandler, cards) {
  const ritCardsArr = Object.values(cards).flat()
  let result = getFormattedCards.call(this, ritCardsArr)
  if (Object.keys(cards).length === 1 && cards['RIVER']) {
    // For turn
    result = [null, null, null, null, ...result]
  } else if (
    (Object.keys(cards).length === 1 && cards['TURN']) ||
    (Object.keys(cards).length === 2 && cards['TURN'] && cards['RIVER'])
  ) {
    // For turn and river
    result = [null, null, null, ...result]
  }
  return result
}

function getOpenCardsInfo(this: RoomHandler, params: any) {
  const cards = []

  if (params.gameInitResponseData) {
    const nonRitCardsArr = Object.values(params.gameInitResponseData.dealerCards).flat()
    const ritCards = getRitCards.call(this, params.gameInitResponseData.dealerCardsRit)
    const nonRitCards = getFormattedCards.call(this, nonRitCardsArr)

    if (nonRitCards) {
      cards.push(...nonRitCards)
      const cardsString = cards.join(',')
      if (nonRitCards.length === 5) {
        ritCards.forEach((ritCard) => {
          if (cardsString.includes(ritCard)) {
            cards.push(null)
          } else {
            cards.push(ritCard)
          }
        })
      }
    }
  }

  return cards
}

function getFlopStateInfo(this: RoomHandler, params: any) {
  const openCards = getOpenCardsInfo.call(this, params)
  return openCards.length > 0 ? 'postFlop' : 'preFlop'
}

function getGameNumberOfCards(this:RoomHandler) {
  const gameId = this.parseInt(this.roomProperties.miniGameTypeId)

  let gameNumberOfCards = NUMBER_OF_CARDS.HOLD_EM
  if (gameId === GAME_ID.PLO_4) gameNumberOfCards = NUMBER_OF_CARDS.PLO_4
  if (gameId === GAME_ID.PLO_5) gameNumberOfCards = NUMBER_OF_CARDS.PLO_5
  if (gameId === GAME_ID.PLO_6) gameNumberOfCards = NUMBER_OF_CARDS.PLO_6

  return gameNumberOfCards

}

function getUserData(this: RoomHandler, username) {
  const userInRoom = this?.sfs?.userManager?.getUserByName(username)
  const result = { avatarId: null, userId: null, level: null, device: null, location: null }
  if (userInRoom) {
    const userThemeSettings = userInRoom?.getVariable('userThemeSettings')?._value
      ? JSON.parse(userInRoom.getVariable('userThemeSettings')._value)
      : null
    const sfsUserSpecificData = userInRoom?.getVariable('sfsUserSpecificData')?._value
      ? JSON.parse(userInRoom.getVariable('sfsUserSpecificData')._value)
      : null
    if (userThemeSettings) {
      result.avatarId = userThemeSettings.avatarImage
      result.userId = userThemeSettings.userId
    }
    if (sfsUserSpecificData) {
      result.level = sfsUserSpecificData.level
      result.device = sfsUserSpecificData.device
      result.location = sfsUserSpecificData.location
    }
  }

  return result
}

function getUserSeatInfo(this: RoomHandler, params: any) {
  const result = { seats: [], timestamp: 0 }

  const flopState = getFlopStateInfo.call(this, params)
  const currentUserCards = params.playerInfoResponseData?.playerCards || []
  const gameNumberOfCards = getGameNumberOfCards.call(this)

  if (params.seatInfoRsponseData) {
    let userList = params.seatInfoRsponseData.seatResponseDataList
    Logger.addLog(`GameInitResponse data - ${JSON.stringify(params.gameInitResponseData)}`)
    Logger.addLog(`Init user list ${JSON.stringify(params.seatInfoRsponseData.seatResponseDataList)}`)
    if (!params.gameInitResponseData) {
      userList = userList.filter(user => user.userName === SfsConnector.username)
    } else {
      this.setInit(true)
      this.setGameStarted(true)
    }
    userList.forEach((user) => {
      let state =
        flopState === 'postFlop' && ['sb', 'bb', 'inuse'].includes(user.caption.toLowerCase())
          ? 'none'
          : user.caption.toLowerCase()
      if (params.gameInitResponseData && flopState === 'preFlop') {
        if (user.seatId - 1 === params.gameInitResponseData.smallBlindSeatId - 1) {
          state = 'sb'
        }

        if (user.seatId - 1 === params.gameInitResponseData.bigBlindSeatId - 1) {
          state = 'bb'
        }
      }
      let cards = []
      if (user.userName === SfsConnector.username) {
        cards = getFormattedCards.call(this, currentUserCards)
        if (!this.isTableShifted) {
          Logger.addLog('Previous user seat id set')
          this.previousUserSeatId = user.seatId - 1
        }
      } else {
        cards = new Array(gameNumberOfCards).fill('CB')
      }
      const userData = getUserData.call(this, user.userName)

      result.seats.push({
        seatId: user.seatId - 1,
        userId: this.parseInt(userData.userId),
        avatarId: this.parseInt(userData.avatarId),
        username: this.parseString(user.userName)?.trim() || 'Anon',
        stake: this.parseFloat(user.userChips),
        level: this.parseString(userData.level),
        device: this.parseString(userData.device),
        location: this.parseString(userData.location),
        state,
        cards: cards,
      })
    })
  }

  // if (source.spectators && source.spectators.details) {
  //   const userInfo: any[] = Object.values(source.spectators.details)
  //   for (const user of userInfo) {
  //     const seatId = this.parseInt(user.tableIndex)
  //
  //     if (seatId === -1) continue
  //
  //     let userCards = this.parseString(user.playersCards)
  //     if (this.parseInt(user.userId) === session.USER_ID) {
  //       userCards = source.playerCards ? this.parseString(source.playerCards) : ''
  //     }
  //
  //     const cards = getFormattedCards.call(this, userCards)
  //
  //     const userState = getUserCaption.call(this, user, flopState)
  //     const state = flopState === 'postFlop' && ['sb', 'bb'].includes(userState) ? 'none' : userState
  //
  //     const location = user.state && user.state !== 'none'
  //       ? this.parseString(user.state)
  //       : ''
  //
  //     result.seats.push({
  //       seatId,
  //       userId: this.parseInt(user.userId),
  //       avatarId: this.parseInt(user.avatarNumber),
  //       username: this.parseString(user.userName)?.trim() || 'Anon',
  //       stake: this.parseFloat(user.tempBetBalance),
  //       level: this.parseString(user.tierLevelName),
  //       device: this.parseString(user.deviceType),
  //       isOnFire: this.parseBool(user.isOnFire),
  //       location,
  //       state,
  //       cards
  //     })
  //   }
  // }

  result.timestamp = params.timestamp

  // Saving userList info in room
  this.setUserList(result.seats)

  return result
}

function getUserNotesInfo(this: RoomHandler, params: any) {
  const currentUserNotes = params?.playerNotesResponseData?.notes || []
  const result = []

  if (currentUserNotes.length) {
    const userNotesInfo: any = Object.values(currentUserNotes)
    for (const user of userNotesInfo) {
      result.push({
        userName: this.parseString(user.opponentUsername),
        color: this.parseString(user.color),
        message: this.decodeBase64(this.parseString(user.message))
      })
    }
  }
  return result
}

function getUserNotes(this: RoomHandler, params: any) {
  const currentUserNotes = params?.playerNotesResponseData?.notes || []
  const result = {}

  if (currentUserNotes.length) {
    const players: any = Object.values(currentUserNotes)
    for (const player of players) {
      result[this.parseString(player.opponentUsername)] = {
        userName: this.parseString(player.opponentUsername),
        color: this.parseString(player.color),
        message: this.decodeBase64(this.parseString(player.message))
      }
    }
  }
  return result
}

function getDealerSeatIdInfo(this: RoomHandler, params: any) {
  if (params.gameInitResponseData) {
    return params.gameInitResponseData.dealerSeatId - 1
  } else {
    return 0
  }
}

function getTurnInfo(this: RoomHandler, params: any) {
  if (params.userTurnResponseData) {
    const result: any = { }
    const actionList = params.userTurnResponseData.userTurnOptions
    result.callAmount = this.parseFloat(actionList[ACTION_ID['Call']])
    result.fold = actionList[ACTION_ID["Fold"]] === null
    result.check = actionList[ACTION_ID["Check"]] === null

    if (actionList[ACTION_ID["Raise"]]) {
      const raiseAmount = actionList[ACTION_ID['Raise']]
      result.raise = { min: this.parseInt(raiseAmount[0]), max: this.parseInt(raiseAmount[1]) }
    } else {
      result.raise = null
    }
    result.timestamp = params.timestamp
    return result
  }

  return null
}

function getTimerName(this: RoomHandler, response: any) {

  if (response.timerName === 'extraTimer') {
    return 'extraTime'
  } else if (response.timerName === 'disconnectionTimer') {
    return 'disconnectedTime'
  } else {
    return 'turnTime'
  }
}

function getAdvanceTurnInfo(this: RoomHandler, params: any) {
  if (params.advanceActionResponseData) {
    const advanceBet = this.parseFloat(params.advanceActionResponseData[ACTION_ID["Call"]])
    const timeStamp = params.timestamp
    return { advanceBet, timeStamp }
  }
  return null
}

function getSpinnerInfo(this: RoomHandler, params: any) {
  const result: any = { timestamp: 0 }

  if (params.userTurnResponseData || params.userTurnResponseDataToOthers) {
    const turnData = params.userTurnResponseData || params.userTurnResponseDataToOthers
    result.spinnerInfo = {
      timerName: getTimerName.call(this, turnData),
      timerTime: this.parseInt(turnData.turnTime),
      turnSeatId: this.parseInt(params.gameInitResponseData.whoseTurnSeatId) - 1,
    }
  }

  result.timestamp = params.timestamp

  return result
}

function getPostBlindInfo(this: RoomHandler, params: any) {
  const result = { gamePostBlind: false, showPostBlindCheckbox: false, fromInit: true, timestamp: params.timestamp }

  if (params.autoPostBBResponseData) {
    result.gamePostBlind = params.autoPostBBResponseData.autoPostBB
    result.showPostBlindCheckbox = params.autoPostBBResponseData.showAutoPostBB
  }

  return result
}

function getWaitingListInfo(this: RoomHandler, params: any) {
  const result = {
    usersCount: null,
    userPosition: null,
    showCheckbox: false,
    joined: false,
    fromInit: true,
    timestamp: params.timestamp
  }
  if (params.waitingListResponseData) {
    result.usersCount = params.waitingListResponseData.waitListSize
    result.userPosition = params.waitingListResponseData.userPosition
    result.showCheckbox = this.parseBool(params.waitingListResponseData.showJoinWaitListButton)
    result.joined = params.waitingListResponseData.userJoinedWaitingList
  }

  return result
}

function getSplitPotsInfo(this: RoomHandler, params: any) {
  const result = []
  if (params.potInfoResponseData?.potAmountList) {
    result.push(...params.potInfoResponseData.potAmountList)
  }
  return result
}

function getSplitPotsRitInfo(this: RoomHandler, params: any) {
  const result = []
  if (params.potInfoResponseData?.potAmountListRit) {
    result.push(...params.potInfoResponseData.potAmountListRit)
  }
  return result
}

function getGameChipsInfo(this: RoomHandler, params: any) {
  const result = []

  if (params.seatInfoRsponseData?.seatResponseDataList) {

    const userList: any = params.seatInfoRsponseData?.seatResponseDataList
    userList.forEach(user => {
      const amount = parseFloat(user.betAmout)
      const seatId = parseInt(user.seatId) - 1
      if (amount) {
        result.push({ seatId, amount })
      }
    })
  }

  return result
}

function getGameStateInfo(this: RoomHandler, params: any) {

  const gameId = this.parseInt(this.roomProperties.miniGameTypeId)

  const gameNumberOfCards = getGameNumberOfCards.call(this)

  // const isPrivateTable = this.parseBool(source.privateTable)
  const isPracticeGame = this.parseInt(this.roomProperties.coinType) === COIN_TYPE.PRACTICE
  const isCashGame = this.parseInt(this.roomProperties.coinType) === COIN_TYPE.CASH
  const isZoomGame = this.roomProperties.gameType === GAME_TYPE.ZOOM_GAME
  const isTableShifted = this.isTableShifted

  const currentUser = params.seatInfoRsponseData?.seatResponseDataList.filter(user => user.userName === SfsConnector.username) ?? []
  const userSeatId = currentUser[0] ? currentUser[0].seatId - 1 : -1
  const userSeated = !!currentUser[0] && !(currentUser[0]?.caption === 'Reserved')
  const userInGame = !!currentUser[0] && !(currentUser[0]?.caption === 'Reserved' || currentUser[0]?.caption === 'Sitout')

  return {
    availableExtraTime: this.parseInt(this.roomProperties.extraTime),
    userSeated: this.parseBool(userSeated),
    userInGame: this.parseBool(userInGame),
    userSeatId: this.parseInt(userSeatId),
    gameBigBlind: this.parseInt(this.roomProperties.bigBlind),
    gameSmallBlind: this.parseInt(this.roomProperties.smallBlind),
    gameTotalPotAmount: this.parseFloat(params.potInfoResponseData?.totalPotAmount),
    gameNumberOfSeats: this.parseInt(this.roomProperties.maxSize),
    gameAnonymous: this.parseBool(this.roomProperties.isAnonymous),
    // gameOptionRitChecked: this.parseBool(source.ritCheckBox),
    // gameOptionStraddleChecked: this.parseBool(source.straddle),
    gameRitAllowed: this.parseBool(this.roomProperties.isRit),
    gameStraddleAllowed: this.parseBool(this.roomProperties.isStraddle),
    gameAntiBankingTime: this.parseInt(this.roomProperties.antiBankingTime),
    // In case if zoom
    isAutoSitout: this.parseBool(false),
    // gameOptionAutoReBuyChecked: this.parseBool(source.autoRebuyChecked),
    // gameOptionAutoDoubleReBuyChecked: this.parseBool(source.autoDoubleRebuyChecked),
    // gameOptionAutoAddOnChecked: this.parseBool(source.autoAddonChecked),
    // gameAddOn: this.parseBool(source.addonButtonShow),
    // gameAutoReBuyAllowed: this.parseBool(source.rebuyIn),
    // gameAutoDoubleReBuyAllowed: this.parseBool(source.doubleRebuyIn),
    // gameAutoAddOnAllowed: this.parseBool(source.addon),
    // gameReBuyAllowed: this.parseBool(source.rebuyIn),
    // showHandStrength: this.parseBool(source.handStrength) && this.parseBool(source.dealerBestCards) && this.parseBool(source.userBestCards),
    // sitOutNextHand: this.parseBool(source.sitOutCheckBox?.sitOutNextHand),
    isTourney: false,
    anteAmount: this.parseInt(this.roomProperties.ante),
    // gameName: this.parseString(source.tournamentName),
    gameHandId: this.parseInt(this.gameHandId),
    isInit: true,
    // isProgressiveBounty,
    gameNumberOfCards,
    gameId,
    // isPrivateTable,
    isPracticeGame,
    isCashGame,
    isZoomGame,
    isTableShifted
  }
}

function getUserStateInfo(this: RoomHandler, params: any) {
  const result = { isFolded: false, isSitOut: false }

  if (params.seatInfoRsponseData) {
    const userList = params.seatInfoRsponseData.seatResponseDataList
    const user = userList.find(_user => _user.username === SfsConnector.username)

    if (user) {
      if (user.caption === 'Sitout') { result.isSitOut = true }
      if (user.caption === 'Fold') { result.isFolded = true }
    }
  }

  return result
}

function getHandStrengthInfo(this: RoomHandler, params: any) {

  const result: any = { }

  if (this.parseBool(params.handStrength)) {
    result.handStrength = this.parseString(params.handStrength)
  }

  result.timestamp = params.timestamp

  return result
}

function getReservedSeats(this: RoomHandler, params: any) {
  if (params.seatInfoRsponseData?.seatResponseDataList) {
    return params.seatInfoRsponseData.seatResponseDataList.filter(user => user.caption === 'Reserved').map(_user => ({
      seatId: this.parseInt(_user.seatId) - 1,
      status: 'reserved',
      timestamp: params.timestamp
    }))
  }
  return []
}

function getShowCardsInfo(this: RoomHandler, params: any) {
  const result = { userCards: [], timestamp: 0 }

  if (params.showCardsResponseData) {
    const userCardsInfo = params.showCardsResponseData.showCardsList
    // const seatIdArr = Object.keys(userCardsInfo)
    // seatIdArr.forEach((_seatId) => {
    //   const cards = getFormattedCards.call(this, userCardsInfo[_seatId])
    //   const seatId = this.parseInt(_seatId) - 1
    //   result.userCards.push({ cards, seatId })
    // })
  }

  result.timestamp = params.timestamp

  return result
}

function getExtraTimer(this: RoomHandler, params: any) {
  const result = {
    seatId: null,
    status: null,
    timestamp: null,
  }

  if (params.userTurnResponseData && (params.userTurnResponseData.timerName === 'extraTimer' || params.userTurnResponseData.timerName === 'disconnectionTimer')) {
    const status = params.userTurnResponseData.timerName
    result.seatId = this.parseInt(params.gameInitResponseData.whoseTurnSeatId) - 1
    result.status = status
    result.timestamp = params.timestamp
  }

  return result

}

function getExtraTimeAvailability(this: RoomHandler, params) {
  let isExtraTimeEnabled = false
  if (params.extraTurnTimeResponseData) {
    isExtraTimeEnabled = params.extraTurnTimeResponseData.isExtraTimeEnabled
  }
  this.setRoomProperties('isExtraTimeEnabled', isExtraTimeEnabled)
  return isExtraTimeEnabled
}

function getJoinSimilarData(this:RoomHandler) {
  const result = {
    isJoinSimilarTableAllowed: false,
    maxTablesPerUser: 0,
  }
  const zoomLobbyDetails = joinedZoomLobby.get(this.roomProperties.configId)
  if (zoomLobbyDetails) {
    result.isJoinSimilarTableAllowed = zoomLobbyDetails.isJoinSimilarTableAllowed
    result.maxTablesPerUser = zoomLobbyDetails.maxTablesPerUser
  }

  return result
}

async function processTableInit(this:RoomHandler, params, isShiftingTable) {
  try {
    const gameState: any = { }
    const dealerState: any = { }
    const showUserCards: any = { }
    const hideUserCards: any = { }
    const hideMessageState: any = { }
    const hideActions: any = { }
    const extraTime: any = { }
    const userSeatedState: any = { }
    const findingOpponents: any = { }

    const gameSpinner = getSpinnerInfo.call(this, params)
    const gamePots = getSplitPotsInfo.call(this, params)
    const gamePotsRit = getSplitPotsRitInfo.call(this, params)
    const userSeats = getUserSeatInfo.call(this, params)
    const userNotes = getUserNotesInfo.call(this, params)
    const allUserNotes = getUserNotes.call(this, params)
    const openCards = getOpenCardsInfo.call(this, params)
    const gameChips = getGameChipsInfo.call(this, params)
    const flopState = getFlopStateInfo.call(this, params)
    const dealSeatId = getDealerSeatIdInfo.call(this, params)
    const waitingListDetails = getWaitingListInfo.call(this, params)
    const handStrength = getHandStrengthInfo.call(this, params)
    const userTurnOptions = getTurnInfo.call(this, params)
    const userAdvanceTurnOptions = getAdvanceTurnInfo.call(this, params)
    const postBlinds = getPostBlindInfo.call(this, params)
    const reservedSeats = getReservedSeats.call(this, params)
    const showCards = getShowCardsInfo.call(this, params)
    const extraTimeSeat = getExtraTimer.call(this, params)
    const { isFolded, isSitOut } = getUserStateInfo.call(this, params)
    const showExtraTimer = getExtraTimeAvailability.call(this, params)
    const { isJoinSimilarTableAllowed, maxTablesPerUser } = getJoinSimilarData.call(this, params)

    const {
      availableExtraTime,
      userSeated,
      userInGame,
      userSeatId,
      gameBigBlind,
      gameSmallBlind,
      gameTotalPotAmount,
      gameNumberOfSeats,
      gameNumberOfCards,
      gameAnonymous,
      gameOptionRitChecked,
      gameAntiBankingTime,
      gameOptionStraddleChecked,
      gameRitAllowed,
      gameStraddleAllowed,
      isAutoSitout,
      gameOptionAutoReBuyChecked,
      gameOptionAutoDoubleReBuyChecked,
      gameOptionAutoAddOnChecked,
      gameAddOn,
      gameAutoReBuyAllowed,
      gameAutoDoubleReBuyAllowed,
      gameAutoAddOnAllowed,
      gameReBuyAllowed,
      gameLevel,
      showHandStrength,
      sitOutNextHand,
      gameId,
      isTourney,
      isProgressiveBounty,
      isInit,
      isPrivateTable,
      isPracticeGame,
      isCashGame,
      isZoomGame,
      gameName,
      anteAmount,
      gameHandId,
      isTableShifted
    } = getGameStateInfo.call(this, params)

    const userCards = userSeats.seats.find(user => user.seatId === userSeatId)?.cards

    const turnSeatId = gameSpinner.spinnerInfo?.turnSeatId || null

    const currentUser = userSeats.seats.find(user => user.seatId === userSeatId)

    // const reJoinState = {
    //   isAutoSitout,
    //   fromInit: true,
    //   timestamp: params.timestamp
    // }

    extraTime.availableExtraTime = availableExtraTime
    extraTime.timestamp = null

    gameState.userSeatId = userSeatId
    gameState.dealSeatId = dealSeatId
    gameState.turnSeatId = turnSeatId
    gameState.openCards = openCards
    gameState.gameNumberOfSeats = gameNumberOfSeats
    gameState.gameNumberOfCards = gameNumberOfCards
    gameState.userSeats = userSeats.seats
    gameState.userSeated = userSeated
    gameState.userInGame = userInGame
    gameState.userNotes = userNotes
    gameState.isFolded = isFolded
    gameState.isSitOut = isSitOut
    gameState.flopState = flopState
    gameState.gameChips = gameChips
    gameState.gameAnonymous = gameAnonymous
    gameState.gameOptionRitChecked = gameOptionRitChecked
    gameState.gameOptionStraddleChecked = gameOptionStraddleChecked
    gameState.gameRitAllowed = gameRitAllowed
    gameState.gameStraddleAllowed = gameStraddleAllowed
    gameState.gameOptionAutoReBuyChecked = gameOptionAutoReBuyChecked
    gameState.gameOptionAutoDoubleReBuyChecked = gameOptionAutoDoubleReBuyChecked
    gameState.gameOptionAutoAddOnChecked = gameOptionAutoAddOnChecked
    gameState.gameTotalPotAmount = gameTotalPotAmount
    gameState.gamePots = gamePots
    gameState.gamePotsRit = gamePotsRit
    gameState.sitOutNextHand = sitOutNextHand
    gameState.isAutoSitout = isAutoSitout
    gameState.gameId = gameId
    gameState.isTourney = isTourney
    gameState.isPrivateTable = isPrivateTable
    gameState.isPracticeGame = isPracticeGame
    gameState.isCashGame = isCashGame
    gameState.isZoomGame = isZoomGame
    gameState.isTableShifted = isTableShifted
    gameState.gameName = gameName
    gameState.anteAmount = anteAmount
    gameState.isProgressiveBounty = isProgressiveBounty
    gameState.gameHandId = gameHandId
    gameState.tableThemeId = isZoomGame && 'Zoom'
    // gameState.finalTableThemeId = tableThemeInfo.finalTableThemeId
    // gameState.isDealMaking = dealMakingInfo.isDealMaking
    // gameState.isSng = sngDetail.isSng
    // gameState.isFreeRollTourney = freeRollTourneyDetail.isFreeRollTourney

    gameState.gameAutoDoubleReBuyAllowed = gameAutoDoubleReBuyAllowed
    gameState.gameAutoAddOnAllowed = gameAutoAddOnAllowed
    gameState.gameReBuyAllowed = gameReBuyAllowed
    gameState.handStrength = handStrength
    gameState.isInit = isInit

    gameState.gameLevel = gameLevel
    gameState.gameAutoReBuyAllowed = gameAutoReBuyAllowed
    gameState.gameBigBlind = gameBigBlind
    gameState.gameSmallBlind = gameSmallBlind
    gameState.gameAntiBankingTime = gameAntiBankingTime
    gameState.tableShifting = isShiftingTable
    gameState.timestamp = params.timestamp
    gameState.isChatBlocked = false

    gameState.isJoinSimilarTableAllowed = isJoinSimilarTableAllowed
    gameState.maxTablesPerUser = maxTablesPerUser

    dealerState.dealSeatId = dealSeatId
    dealerState.timestamp = params.timestamp

    showUserCards.userCards = userCards
    showUserCards.timestamp = params.timestamp

    hideMessageState.fromInit = true
    hideMessageState.timestamp = params.timestamp
    hideActions.timestamp = params.timestamp
    hideUserCards.timestamp = params.timestamp

    userSeatedState.userSeated = userSeated
    userSeatedState.timestamp = params.timestamp

    findingOpponents.timestamp = params.timestamp

    this.fireDataEvent('table-init', gameState)
    this.fireDataEvent('table-update-user-notes', allUserNotes)

    // Animation events
    this.fireAnimationEvent('table-init', { isGameStarted: this.gameStarted, isInit: this.isInit, ...gameState })
    this.setInit(true)
    this.fireAnimationEvent('table-user-seated', userSeatedState)

    // Update table tabs game id
    this.fireAnimationEvent('table-update-game-id', { gameId: gameState.gameId })

    if (showCards.userCards?.length) {
      this.fireAnimationEvent('table-deal-cards-open-cards', showCards)
    }

    // Show spinner
    if (gameSpinner.spinnerInfo) {
      this.fireAnimationEvent('table-spinner-timing-show', gameSpinner)
    }

    // Show extra timer icon
    if (userInGame && showExtraTimer) {
      this.fireAnimationEvent('table-player-extra-timer-show', extraTime)
    } else {
      this.fireAnimationEvent('table-player-extra-timer-hide', extraTime)
    }

    // Show reserved seats status
    reservedSeats.forEach(seats => {
      this.fireAnimationEvent('table-player-status', seats)
    })

    // Show extra/disconnected time status
    if (extraTimeSeat.status) {
      this.fireAnimationEvent('table-player-status', extraTimeSeat)
    }

    // Show/Hide deal
    // if (this.isTourney) {
    //   if (dealMakingInfo.isDealMaking) {
    //     this.fireAnimationEvent('table-deal-making-action-show', dealMakingInfo)
    //   } else {
    //     this.fireAnimationEvent('table-deal-making-action-hide', dealMakingInfo)
    //   }
    // }

    // Show/hide bounty in tourneys
    // if (this.isTourney) {
    //   this.fireAnimationEvent('table-bounty-show', bountyDetails)
    //   this.fireAnimationEvent('table-details-set-data', timerDetails)
    // }

    // Show/Hide user action
    if (userInGame && !isFolded && !isSitOut && userTurnOptions) {
      this.fireAnimationEvent('table-player-action-show', userTurnOptions)
    } else {
      this.fireAnimationEvent('table-player-action-hide', hideActions)
    }

    // Show/Hide advance action
    if (userInGame && !isFolded && !isSitOut && userAdvanceTurnOptions) {
      this.fireAnimationEvent('table-player-advance-action-show', userAdvanceTurnOptions)
    } else {
      this.fireAnimationEvent('table-player-advance-action-hide', hideActions)
    }

    // Show hand strength
    if (showHandStrength) {
      this.fireAnimationEvent('table-player-hand-strength-show', handStrength)
    }

    if (userSeated) {
      this.fireAnimationEvent('table-player-hand-strength-meter-show', handStrength)
    } else {
      this.fireAnimationEvent('table-player-hand-strength-meter-hide', handStrength)
    }

    // Show/Hide tourney message
    // if (tourneyMessage.showTableMessages) {
    //   this.fireAnimationEvent('table-tourney-message-show', tourneyMessage)
    // } else {
    //   this.fireAnimationEvent('table-tourney-message-hide', tourneyMessage)
    // }

    // Show/Hide tourney timer
    // if (tourneyMessage.showTourneyBreak) {
    //   this.fireAnimationEvent('table-tourney-break-show', tourneyMessage)
    // } else {
    //   this.fireAnimationEvent('table-tourney-break-hide', hideMessageState)
    // }

    // Set tourney timer
    // if (tourneyMessage.showTourneyBreak && tourneyMessage.tourneyBreakTimer) {
    //   this.fireAnimationEvent('table-tourney-break-timer-set', tourneyMessage)
    // }

    // Show/Hide tourney winner
    // if (tourneyMessage.showTourneyWinner) {
    //   this.fireAnimationEvent('table-tourney-winner-show', tourneyMessage)
    // }

    // Show/Hide addOn button
    if (gameAddOn) {
      this.fireAnimationEvent('table-add-on-action-show', hideMessageState)
    } else {
      this.fireAnimationEvent('table-add-on-action-hide', hideMessageState)
    }

    // Show/Hide rejoin
    // const showReJoin = isSitOut && userSeated
    //
    // if (showReJoin) {
    //   this.fireAnimationEvent('table-rejoin-show', reJoinState)
    // } else {
    //   this.fireAnimationEvent('table-rejoin-hide', hideMessageState)
    // }

    // Show/Hide post blinds
    if (userSeated && !userInGame && userSeats.seats.length > 2 && postBlinds.showPostBlindCheckbox) {
      this.fireAnimationEvent('table-post-blinds-show', postBlinds)
    } else {
      this.fireAnimationEvent('table-post-blinds-hide', hideMessageState)
    }

    // Show/Hide waiting list
    if (!userSeated && waitingListDetails.showCheckbox) {
      this.fireAnimationEvent('table-waiting-list-show', waitingListDetails)
    } else {
      this.fireAnimationEvent('table-waiting-list-hide', hideMessageState)
    }

    // Show hide user tab cards
    if (gameState.userInGame && gameState.userSeated && userCards?.length) {
      this.fireAnimationEvent('table-player-tab-cards-show', showUserCards)
    } else {
      this.fireAnimationEvent('table-player-tab-cards-hide', hideUserCards)
    }

    // Show hide user tab indicator
    if (userInGame && (turnSeatId === gameState.userSeatId)) {
      this.fireAnimationEvent('table-player-tab-timer-show', hideUserCards)
    } else {
      this.fireAnimationEvent('table-player-tab-timer-hide', hideUserCards)
    }

    if (currentUser && userSeats.seats.length === 1) {
      this.fireAnimationEvent('table-show-finding-opponents', findingOpponents)
    } else {
      this.fireAnimationEvent('table-hide-finding-opponents', findingOpponents)
      this.clearFindingOpponentTimeout()
    }

  } catch (e) {
    Sentry.error(`Error in table init for smartfox - ${e}`)
  }

}

export default {
  requestMethod: tableInitRequest,
  responseHandlers: [{
    triggerAction: TABLE_INIT_REQUEST,
    processMethod: processTableInit
  }]
}
