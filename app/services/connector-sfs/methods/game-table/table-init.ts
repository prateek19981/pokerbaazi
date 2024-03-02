import { TABLE_EVENT } from '../sfs-connector-methods'
import { RoomHandler } from '../../connector'
import { COIN_TYPE, FLOP_STATE, GAME_ID, GAME_TYPE, LOBBY_ID, NUMBER_OF_CARDS } from '@constants'
import { ACTION_ID, HAND_RANK } from '../../constants'
import { Logger } from '@baazi-games/rn-services-logger'
import { sfsLoginDetails } from '../../sfs-login-details'
import { ErrorHandler, joinRoomQueue } from '@services'
import { Device } from '@baazi-games/rn-utils-device'

async function tableInitRequest(this:RoomHandler) {
  this.sendExtensionRequest(TABLE_EVENT.TABLE_INIT, null, this.room)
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
    ErrorHandler.log(`Not found rank in TableInitNew Engine : ${JSON.stringify({ rank })}`)
    return null
  }
}

function getCardSuit(this: RoomHandler, suit: string) {
  if (suit === 'hearts') return 'H'
  else if (suit === 'spades') return 'S'
  else if (suit === 'clubs') return 'C'
  else if (suit === 'diamonds') return 'D'
  else {
    ErrorHandler.log(`Not found suit in init: ${JSON.stringify({ suit })}`)
    return null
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
  return openCards.length > 0 ? FLOP_STATE.POST_FLOP : FLOP_STATE.PRE_FLOP
}

function getGameNumberOfCards(this:RoomHandler) {
  const gameId = this.parseInt(this.roomProperties.miniGameTypeId)

  let gameNumberOfCards = NUMBER_OF_CARDS.HOLD_EM
  if (gameId === GAME_ID.PLO_4) gameNumberOfCards = NUMBER_OF_CARDS.PLO_4
  if (gameId === GAME_ID.PLO_5) gameNumberOfCards = NUMBER_OF_CARDS.PLO_5
  if (gameId === GAME_ID.PLO_6) gameNumberOfCards = NUMBER_OF_CARDS.PLO_6
  if (gameId === GAME_ID.SUPER_HOLD_EM) gameNumberOfCards = NUMBER_OF_CARDS.SUPER_HOLD_EM

  return gameNumberOfCards

}

function getUserData(this: RoomHandler, username) {
  const userInRoom = this?.sfs?.userManager?.getUserByName(username)
  const result = { avatarId: null, level: null, device: null, location: null, isKycComplete: 0 }
  if (userInRoom) {
    const userThemeSettings = this.getSFSVariable(userInRoom, 'userThemeSettings')
    const sfsUserSpecificData = this.getSFSVariable(userInRoom, 'sfsUserSpecificData')

    if (userThemeSettings) {
      result.avatarId = userThemeSettings.avatarImage
    }
    if (sfsUserSpecificData) {
      result.level = sfsUserSpecificData.level
      result.device = sfsUserSpecificData.device
      result.location = sfsUserSpecificData.location
      result.isKycComplete = this.parseInt(sfsUserSpecificData.isKycComplete || 0)
    }
  }

  return result
}

function getOtherUserCards(this:RoomHandler, params, seatId) {
  const gameNumberOfCards = getGameNumberOfCards.call(this)

  if (params.showHoleCardResponseData?.userCardListMap?.[seatId]) {
    return getFormattedCards.call(this, params.showHoleCardResponseData?.userCardListMap?.[seatId])
  }
  return new Array(gameNumberOfCards).fill('CB')
}

function getUserCaption(this: RoomHandler, user) {
  if (user.caption === 'Sitout') {
    return 'sitOut'
  } else if (user.lastAction === 'Fold') {
    return 'fold'
  } else if (user.caption === 'Disconnected' && !user.isPlaying) {
    return 'disconnectedNotPlaying'
  } else if (user.caption === 'Inuse') {
    return this.roomProperties?.gameType === GAME_TYPE.ZOOM_GAME ? 'none' : user.isPlaying ? 'none' : 'waitingForBlinds'
  } else {
    return user.caption.toLowerCase()
  }
}

function getPlayerStatus(this: RoomHandler, params: any) {
  const result:{
    seatId: number;
    status: null;
    timestamp: number;
  }[] = []
  if (params.seatInfoRsponseData?.seatResponseDataList) {

    const userList: any = params.seatInfoRsponseData?.seatResponseDataList
    userList.forEach(user => {
      const status = { seatId: 0, status: null, timestamp: 0 }
      status.seatId = this.parseInt(user.seatId) - 1
      if (user.caption === 'Inuse' && (['SB', 'BB'].includes(user.lastAction))) {
        status.status = this.roomProperties?.gameType === GAME_TYPE.ZOOM_GAME ? user.lastAction.toLowerCase() : user.isPlaying ? 'none' : 'waitingForBlinds'
        status.timestamp = params.timestamp
      }
      result.push(status)
    })
  }
  return result
}

function getUserSeatInfo(this: RoomHandler, params: any) {
  const result = { seats: [], timestamp: 0, isGameStarted: true }

  const currentUserCards = params.playerInfoResponseData?.playerCards || []

  if (params.seatInfoRsponseData) {
    if (!params.seatInfoRsponseData.isGameStarted && this.roomProperties.gameType === GAME_TYPE.ZOOM_GAME) {
      result.isGameStarted = false
    }
    let userList = params.seatInfoRsponseData.seatResponseDataList

    if (!params.gameInitResponseData && this.roomProperties.gameType === GAME_TYPE.ZOOM_GAME) {
      userList = userList.filter(user => user.userName === sfsLoginDetails.username)
    }

    userList.forEach((user) => {
      const state = getUserCaption.call(this, user)
      let cards
      if (user.userName === sfsLoginDetails.username) {
        cards = getFormattedCards.call(this, currentUserCards)
        this.previousUserSeatId = this.previousUserSeatId ?? user.seatId - 1
        Logger.log(`Previous user seat id set - ${this.previousUserSeatId}`)
      } else {
        cards = ['fold', 'sitOut', 'waitingForBlinds', 'disconnectedNotPlaying'].includes(state) || !params.gameInitResponseData ? [] : getOtherUserCards.call(this, params, user.seatId)
      }
      const userData = getUserData.call(this, user.userName)

      result.seats.push({
        seatId: user.seatId - 1,
        userId: this.parseInt(user.userId),
        avatarId: this.parseInt(userData.avatarId),
        username: this.parseString(user.userName)?.trim() || 'Anon',
        stake: this.parseFloat(user.userChips),
        level: this.parseString(userData.level),
        device: this.parseString(userData.device || 'Mobile'),
        location: this.parseString(userData.location),
        isKycComplete: this.parseInt(userData.isKycComplete || 0),
        state,
        cards,
      })
    })
  }

  result.timestamp = params.timestamp

  // Saving userList info in room
  this.setUserList(result.seats)
  // Removing reserved player so that their avtar won't show in UI
  // but need this info in our userList
  result.seats = result.seats.filter(user => user.state !== 'reserved')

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
        color: this.decodeBase64(this.parseString(user.color)),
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
        color: this.decodeBase64(this.parseString(player.color)),
        message: this.decodeBase64(this.parseString(player.message))
      }
    }
  }
  return result
}

function getDealerSeatIdInfo(this: RoomHandler, params: any) {
  return params.gameInitResponseData ? params.gameInitResponseData.dealerSeatId - 1 : -1
}

function getTurnInfo(this: RoomHandler, params: any, currentUser: any) {
  const response = params.userTurnResponseData
  if (response?.userTurnOptions) {
    const result: any = {
      callAmount: null,
      fold: false,
      check: false,
      timestamp: null,
      allIn: null,
      roundMaxBet: 0,
      totalPotAmount: 0,
      raiseMax: 0,
      raiseMin: 0,
      isPotOpen: false,
      gameBigBlind: 0,
      userBalance: currentUser?.stake || 0,
    }
    const actionList = response.userTurnOptions
    result.callAmount = this.parseFloat(actionList[ACTION_ID.Call])
    result.fold = actionList[ACTION_ID.Fold] === null
    result.check = actionList[ACTION_ID.Check] === null
    result.allIn = actionList[ACTION_ID.AllIn] === null

    if (actionList[ACTION_ID.Raise]) {
      const raiseAmount = actionList[ACTION_ID.Raise]
      result.raiseMin = this.parseFloat(raiseAmount[0])
      result.raiseMax = this.parseFloat(raiseAmount[1], raiseAmount[0])
    }

    result.roundMaxBet = this.parseFloat(response.roundMaxBet)
    result.totalPotAmount = this.parseFloat(response.totalPot)
    result.gameBigBlind = this.roomProperties.bigBlind
    const flopState = getFlopStateInfo.call(this, params)
    result.isPotOpen = !!result.callAmount || this.parseBool(response.preFlopState) || flopState === FLOP_STATE.PRE_FLOP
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

function getCurrentUserSeatId(this:RoomHandler) {
  const user = this.userList.find(_user => _user.username === sfsLoginDetails.username)
  return user?.seatId ?? -1
}

function getAdvanceTurnInfo(this: RoomHandler, params: any) {
  if (params.advanceActionResponseData) {
    const seatId = getCurrentUserSeatId.call(this)
    const advanceBet = this.parseFloat(params.advanceActionResponseData[ACTION_ID["Call"]])
    const userTurnOptions = params.advanceActionResponseData.userTurnOptions
    const timeStamp = params.timestamp
    const selectedAdvanceAction = params.advanceActionResponseData.advanceActionId
    return { advanceBet, timeStamp, userTurnOptions, seatId, selectedAdvanceAction }
  }
  return null
}

function getSpinnerInfo(this: RoomHandler, params: any) {
  const result: any = { timestamp: 0 }

  if (params.userTurnResponseData || params.userTurnResponseDataToOthers) {
    const turnData = params.userTurnResponseData || params.userTurnResponseDataToOthers
    const timerName = getTimerName.call(this, turnData)
    result.spinnerInfo = {
      timerName,
      timerTime: this.parseInt(turnData.turnTime),
      preflopExtraTime: this.parseInt(turnData.extraTimePreflop),
      availableExtraTime: this.parseInt(turnData.extraTurnTime),
      turnSeatId: this.parseInt(params.gameInitResponseData.whoseTurnSeatId) - 1,
      flipUser: false,
    }
    result.isExtraTimer = params.userTurnResponseData && timerName === 'extraTime'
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
  const { userPosition } = params.waitingListResponseData || {}
  if (params.waitingListResponseData) {
    result.usersCount = params.waitingListResponseData.waitListSize
    result.userPosition = userPosition > 0 ? userPosition - 1 : userPosition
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

function getBetChipsInfo(this: RoomHandler, params: any) {
  const result = { betChipsInfo: [], timestamp: 0 }
  if (params.seatInfoRsponseData?.seatResponseDataList) {

    const userList: any = params.seatInfoRsponseData?.seatResponseDataList
    userList.forEach(user => {
      const amount = this.parseFloat(user.betAmout)
      const seatId = this.parseInt(user.seatId) - 1
      const balance = this.parseFloat(user.userChips)
      if (amount) {
        result.betChipsInfo.push({ seatId, amount, balance })
      }
    })
  }
  return result
}

function getUserExtraTimer(this: RoomHandler, params:any) {
  if (params.playerInfoResponseData?.extraHandTime >= 0) {
    return {
      availableExtraTime: params.playerInfoResponseData?.extraHandTime,
      preflopExtraTime: params.playerInfoResponseData?.extraTimePreflop,
      preflopExtraTimeEnabled: params.extraTimePreflopResponseData.extraTimerEnabled
    }
  }
  return null
}

function getGameStateInfo(this: RoomHandler, params: any) {

  const gameId = this.parseInt(this.roomProperties.miniGameTypeId)

  const gameNumberOfCards = getGameNumberOfCards.call(this)

  const isPracticeGame = this.parseInt(this.roomProperties.coinType) === COIN_TYPE.PRACTICE
  const isCashGame = this.parseInt(this.roomProperties.coinType) === COIN_TYPE.CASH
  const isZoomGame = this.roomProperties.gameType === GAME_TYPE.ZOOM_GAME
  const isAllInFold = this.roomProperties.gameType === GAME_TYPE.All_IN_OR_FOLD
  const isSuperHoldem = this.roomProperties.miniGameTypeId === GAME_ID.SUPER_HOLD_EM
  const isPrivateTable = this.roomProperties.lobbyId === LOBBY_ID.PRIVATE_TABLE

  const currentUser = params.seatInfoRsponseData?.seatResponseDataList.filter(user => user.userName === sfsLoginDetails.username) ?? []
  const userSeatId = currentUser[0] ? currentUser[0].seatId - 1 : -1
  const userSeated = !!currentUser[0] && !(currentUser[0]?.caption === 'Reserved')
  const userInGame = !!currentUser[0] && currentUser[0]?.isPlaying && !(currentUser[0]?.caption === 'Reserved' || currentUser[0]?.caption === 'Sitout')
  const gameOptionRitChecked = this.parseBool(params.runItTwiceResponseData?.runItTwice)
  const gameOptionStraddleChecked = this.parseBool(params.straddleResponseData?.straddle && params.straddleResponseData?.sessionStraddle)

  return {
    userSeated: this.parseBool(userSeated),
    userInGame: this.parseBool(userInGame),
    userSeatId: this.parseInt(userSeatId),
    gameBigBlind: this.roomProperties.bigBlind,
    gameSmallBlind: this.roomProperties.smallBlind,
    gameTotalPotAmount: this.parseFloat(params.potInfoResponseData?.totalPotAmount),
    gameNumberOfSeats: this.parseInt(this.roomProperties.maxSize),
    gameAnonymous: this.parseBool(this.roomProperties.isAnonymous),
    gameRitAllowed: this.parseBool(this.roomProperties.isRit),
    gameStraddleAllowed: this.parseBool(this.roomProperties.isStraddle),
    gameAntiBankingTime: this.parseInt(this.roomProperties.antiBankingTime),
    // In case if zoom
    isAutoSitout: this.parseBool(false),
    isTourney: false,
    anteAmount: this.parseInt(this.roomProperties.ante),
    gameHandId: this.parseInt(params.gameHandId),
    isInit: true,
    gameNumberOfCards,
    gameId,
    isPracticeGame,
    isCashGame,
    isZoomGame,
    sitOutNextHand: false,
    gameOptionRitChecked,
    gameOptionStraddleChecked,
    isAllInFold,
    isSuperHoldem,
    isPrivateTable,
    gameMinBuyIn: this.parseFloat(this.roomProperties.minBuyIn),
    gameMaxBuyIn: this.parseFloat(this.roomProperties.maxBuyIn),
    gameType: this.roomProperties.gameType,
  }
}

function getUserStateInfo(this: RoomHandler, params: any) {
  const result = { isFolded: false, isSitOut: false }

  if (params.seatInfoRsponseData) {
    const userList = params.seatInfoRsponseData.seatResponseDataList
    const user = userList.find(_user => _user.userName === sfsLoginDetails.username)

    if (user) {
      if (user.caption === 'Sitout') { result.isSitOut = true }
      if (user.caption === 'Fold') { result.isFolded = true }
    }
  }

  return result
}

function getHandStrengthInfo(this: RoomHandler, params: any) {

  const result: any = { }

  if (params.playerInfoResponseData?.userBestHand) {
    result.handStrength = this.parseString(HAND_RANK[params.playerInfoResponseData.userBestHand.handRank])
  }

  result.timestamp = params.timestamp

  return result
}

function getUserBestHandInfo(this: RoomHandler, params: any) {

  const result: any = {}

  if (params.playerInfoResponseData?.userBestHand) {
    result.bestHandCards = getFormattedCards.call(this, params.playerInfoResponseData.userBestHand?.bestHandCards)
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
    // const userCardsInfo = params.showCardsResponseData.showCardsList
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
  if (params.userTurnResponseData || params.userTurnResponseDataToOthers) {
    const turnData = params.userTurnResponseData || params.userTurnResponseDataToOthers
    if (
      turnData.timerName === 'extraTimer' || turnData.timerName === 'disconnectionTimer'
    ) {
      result.seatId = this.parseInt(params.gameInitResponseData.whoseTurnSeatId) - 1
      result.status = getTimerName.call(this, turnData)
      result.timestamp = params.timestamp
    }
  }

  return result

}

function getJoinSimilarData(this:RoomHandler) {
  const result = {
    isJoinSimilarTableAllowed: false,
    maxTablesPerUser: 0,
  }
  const zoomLobbyDetails = this.joinedZoomLobby.get(this.roomProperties.configId)
  if (zoomLobbyDetails) {
    result.isJoinSimilarTableAllowed = zoomLobbyDetails.isJoinSimilarTableAllowed
    result.maxTablesPerUser = zoomLobbyDetails.maxTablesPerUser
  }

  return result
}

function getRemoveChipsData(this:RoomHandler, params) {
  const result = {
    removeChips: false
  }
  if (params.handEndBuyoutResponseData) {
    result.removeChips = params.handEndBuyoutResponseData.autoBuyoutEnabled
  }
  return result
}

async function processTableInit(this:RoomHandler, params, isShiftingTable) {
  Logger.log('Table Init')
  joinRoomQueue.roomJoinAcknowledgement(this.room.name)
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
    const handStrengthInfo = getHandStrengthInfo.call(this, params)
    const userAdvanceTurnOptions = getAdvanceTurnInfo.call(this, params)
    const postBlinds = getPostBlindInfo.call(this, params)
    const reservedSeats = getReservedSeats.call(this, params)
    const showCards = getShowCardsInfo.call(this, params)
    const extraTimeSeat = getExtraTimer.call(this, params)
    const { isFolded, isSitOut } = getUserStateInfo.call(this, params)
    const betChips = getBetChipsInfo.call(this, params)
    const removeChipsData = getRemoveChipsData.call(this, params)
    const waitingListDetails = getWaitingListInfo.call(this, params)
    const userBestHandInfo = getUserBestHandInfo.call(this, params)
    const playerStatus = getPlayerStatus.call(this, params)

    const {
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
      gameLevel,
      sitOutNextHand,
      gameId,
      isTourney,
      isProgressiveBounty,
      isInit,
      isPrivateTable,
      isPracticeGame,
      isCashGame,
      isZoomGame,
      isAllInFold,
      isSuperHoldem,
      anteAmount,
      gameHandId,
      gameMaxBuyIn,
      gameMinBuyIn,
      isTutorial,
      gameType,
    } = getGameStateInfo.call(this, params)

    const userCards = userSeats.seats.find(user => user.seatId === userSeatId)?.cards

    const turnSeatId = gameSpinner.spinnerInfo?.turnSeatId || null

    const extraTimeInfo = getUserExtraTimer.call(this, params)

    const currentUser = userSeats.seats.find(user => user.seatId === userSeatId)

    const { isJoinSimilarTableAllowed, maxTablesPerUser } = getJoinSimilarData.call(this, params)
    const userTurnOptions = getTurnInfo.call(this, params, currentUser)

    const reJoinState = {
      isAutoSitout,
      fromInit: true,
      timestamp: params.timestamp
    }

    extraTime.availableExtraTime = extraTimeInfo?.availableExtraTime
    extraTime.preflopExtraTime = extraTimeInfo?.preflopExtraTime
    extraTime.preflopExtraTimeEnabled = extraTimeInfo?.preflopExtraTimeEnabled
    extraTime.timestamp = null

    gameState.isGameStarted = userSeats.isGameStarted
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
    gameState.isTutorial = isTutorial
    gameState.isAllInFold = isAllInFold
    gameState.isSuperHoldem = isSuperHoldem
    gameState.anteAmount = anteAmount
    gameState.isProgressiveBounty = isProgressiveBounty
    gameState.gameHandId = gameHandId
    gameState.gameMaxBuyIn = gameMaxBuyIn
    gameState.gameMinBuyIn = gameMinBuyIn
    gameState.isHandFinished = false
    gameState.gameType = gameType

    gameState.handStrength = handStrengthInfo
    gameState.userBestHand = userBestHandInfo.bestHandCards
    gameState.isInit = isInit

    gameState.gameLevel = gameLevel
    gameState.gameBigBlind = gameBigBlind
    gameState.gameSmallBlind = gameSmallBlind
    gameState.gameAntiBankingTime = gameAntiBankingTime
    gameState.tableShifting = isShiftingTable
    gameState.timestamp = params.timestamp
    gameState.isChatBlocked = false
    gameState.removeChips = removeChipsData.removeChips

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

    // Issue - Community card/hole cards of users from previous hand are shown in current hand
    // JIRA ticket - https://moonshinetechnology.atlassian.net/browse/NGEB-1044
    // Scenarios - Minimise/Maximise app, Reconnection
    // Cause - game.game.game_alldata event have previous hand data even though
    // game.reset event is executed before
    // this check ensures to get current snapshot of the table after table reset is executed
    // gameInitResponseData check ensures that next hand is started
    // and prevents infinite call to game.game_alldata if next hand is not started for any reason
    Logger.log(`Table Init lastGameResetHandId - ${params.lastGameResetHandId} gameHandId - ${params.gameHandId}`)
    if (params.gameInitResponseData && this.gameState.lastGameResetHandId && params.gameHandId === this.gameState.lastGameResetHandId) {
      tableInitRequest.call(this)
      return
    }

    this.gameState.setState(gameState)
    this.gameState.updateGameState('table-update-user-notes', { _playerUserNotes: allUserNotes })
    this.gameState.updateGameState('table-bet-chips', betChips)

    // Animation events
    this.fireAnimationEvent('table-init', gameState)
    this.fireAnimationEvent('table-user-seated', userSeatedState)
    if (userSeats.seats?.length) {
      this.fireAnimationEvent('table-get-latest-vpip', { seats: userSeats.seats })
    }

    if (showCards.userCards?.length) {
      this.fireAnimationEvent('table-deal-cards-open-cards', showCards)
    }

    // Show hide user tab cards
    if (gameState.userInGame && gameState.userSeated && userCards?.length) {
      this.fireAnimationEvent('table-player-tab-cards-show', showUserCards)
    } else {
      this.fireAnimationEvent('table-player-tab-cards-hide', hideUserCards)
    }

    // Show spinner
    if (gameSpinner.spinnerInfo) {
      this.fireAnimationEvent('table-spinner-timing-show', gameSpinner)
    }

    // Show extra timer icon
    if (userInGame && extraTime.availableExtraTime !== null) {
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

    // Show SB and BB status
    playerStatus.forEach(seats => {
      seats?.status && this.fireAnimationEvent('table-player-status', seats)
    })

    // Show/Hide user action
    if (userInGame && !isFolded && !isSitOut && userTurnOptions) {
      this.fireAnimationEvent('table-player-action-show', userTurnOptions)
      if (extraTime.preflopExtraTime) this.fireAnimationEvent('table-preflop-extra-timer-show', extraTime)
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
    if (handStrengthInfo.handStrength) {
      this.fireAnimationEvent('table-player-hand-strength-meter-show', handStrengthInfo)
    }

    if (userSeated) {
      this.fireAnimationEvent('table-player-hand-strength-meter-show', handStrengthInfo)
    } else {
      this.fireAnimationEvent('table-player-hand-strength-meter-hide', handStrengthInfo)
    }

    // Show/Hide rejoin
    const showReJoin = isSitOut && userSeated && !isZoomGame
    if (showReJoin) {
      this.fireAnimationEvent('table-rejoin-show', reJoinState)
    } else {
      this.fireAnimationEvent('table-rejoin-hide', hideMessageState)
    }

    // Show/Hide post blinds
    if (userSeated && !userInGame && userSeats.seats.length > 2 && postBlinds.showPostBlindCheckbox) {
      this.fireAnimationEvent('table-post-blinds-show', postBlinds)
    } else {
      this.fireAnimationEvent('table-post-blinds-hide', hideMessageState)
    }

    if (!Device.isRelease) {
      this.fireAnimationEvent('table-details-set-server-name', { serverAddress: this.serverAddress })
    }

    // Show/Hide waiting list
    if (!userSeated && waitingListDetails.showCheckbox) {
      this.fireAnimationEvent('table-waiting-list-show', waitingListDetails)
    } else {
      this.fireAnimationEvent('table-waiting-list-hide', hideMessageState)
    }

    // Show hide user tab indicator
    if (userInGame && (turnSeatId === gameState.userSeatId)) {
      this.fireAnimationEvent('table-player-tab-timer-show', hideUserCards)
    } else {
      this.fireAnimationEvent('table-player-tab-timer-hide', hideUserCards)
    }

    if (gameState.isZoomGame) {
      if (currentUser && userSeats.seats.length === 1) {
        this.fireAnimationEvent('table-show-finding-opponents', findingOpponents)
      } else {
        this.fireAnimationEvent('table-hide-finding-opponents', findingOpponents)
        this.clearFindingOpponentTimeout()
      }
    }

    if (!params?.seatInfoRsponseData) {
      this.fireAnimationEvent('table-closed', {})
    }

    // Highlight user best hand cards
    if (userBestHandInfo.bestHandCards) {
      this.fireAnimationEvent('table-player-highlight-cards', userBestHandInfo)
    }

  } catch (e) {
    ErrorHandler.log(`Error in table init for smartfox - ${e}`)
    this.fireAnimationEvent('table-closed', {})
  }

}

export default {
  requestMethod: tableInitRequest,
  responseHandlers: [{
    triggerAction: TABLE_EVENT.TABLE_INIT,
    processMethod: processTableInit
  }]
}
